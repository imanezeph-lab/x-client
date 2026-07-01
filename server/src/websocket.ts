import { WebSocket, WebSocketServer as WSServer } from 'ws';
import http from 'http';
import { Pool } from 'pg';
import { v4 as uuidv4 } from 'uuid';

interface Client {
  id: string;
  ws: WebSocket;
  userId?: string;
  subscriptions: Set<string>;
}

export class WebSocketServer {
  private wss: WSServer;
  private clients: Map<string, Client> = new Map();
  private pool: Pool;

  constructor(port: number, pool: Pool) {
    this.pool = pool;
    const server = http.createServer();
    this.wss = new WSServer({ server });

    server.listen(port, () => {
      console.log(`WebSocket server running on ws://localhost:${port}`);
    });
  }

  start(): void {
    this.wss.on('connection', (ws) => {
      const client: Client = {
        id: uuidv4(),
        ws,
        subscriptions: new Set(),
      };
      this.clients.set(client.id, client);

      ws.on('message', (data) => {
        try {
          const message = JSON.parse(data.toString());
          this.handleMessage(client, message);
        } catch {
          this.send(client, { type: 'error', payload: { message: 'Invalid message format' } });
        }
      });

      ws.on('close', () => {
        this.clients.delete(client.id);
        console.log(`Client ${client.id} disconnected`);
      });

      ws.on('error', () => {
        this.clients.delete(client.id);
      });

      this.send(client, {
        type: 'connected',
        payload: { clientId: client.id, timestamp: new Date().toISOString() },
      });

      console.log(`Client ${client.id} connected`);
    });
  }

  private handleMessage(client: Client, message: { type: string; payload?: any }): void {
    switch (message.type) {
      case 'auth':
        client.userId = message.payload?.userId;
        this.send(client, { type: 'auth_ok', payload: { userId: client.userId } });
        break;

      case 'subscribe':
        if (message.payload?.channel) {
          client.subscriptions.add(message.payload.channel);
          this.send(client, {
            type: 'subscribed',
            payload: { channel: message.payload.channel },
          });
        }
        break;

      case 'unsubscribe':
        if (message.payload?.channel) {
          client.subscriptions.delete(message.payload.channel);
        }
        break;

      case 'ping':
        this.send(client, { type: 'pong', payload: { timestamp: Date.now() } });
        break;

      default:
        this.send(client, { type: 'error', payload: { message: `Unknown type: ${message.type}` } });
    }
  }

  send(client: Client, message: any): void {
    if (client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(JSON.stringify(message));
    }
  }

  broadcast(channel: string, message: any, excludeClientIds: string[] = []): void {
    const payload = JSON.stringify({ type: 'broadcast', channel, payload: message });
    for (const client of this.clients.values()) {
      if (excludeClientIds.includes(client.id)) continue;
      if (client.subscriptions.has(channel) && client.ws.readyState === WebSocket.OPEN) {
        client.ws.send(payload);
      }
    }
  }

  broadcastToUser(userId: string, message: any): void {
    const payload = JSON.stringify({ type: 'user', payload: message });
    for (const client of this.clients.values()) {
      if (client.userId === userId && client.ws.readyState === WebSocket.OPEN) {
        client.ws.send(payload);
      }
    }
  }

  notify(userId: string, notification: { title: string; body: string; type: string }): void {
    this.broadcastToUser(userId, { type: 'notification', payload: notification });
  }

  getConnectedCount(): number {
    return this.clients.size;
  }
}
