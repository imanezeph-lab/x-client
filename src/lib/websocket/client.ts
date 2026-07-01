type MessageHandler = (data: any) => void;

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3002';

class WebSocketClient {
  private ws: WebSocket | null = null;
  private handlers: Map<string, Set<MessageHandler>> = new Map();
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private userId: string | null = null;

  connect(userId?: string): void {
    if (this.ws?.readyState === WebSocket.OPEN) return;

    this.userId = userId || null;

    try {
      this.ws = new WebSocket(WS_URL);

      this.ws.onopen = () => {
        if (this.userId) {
          this.send({ type: 'auth', payload: { userId: this.userId } });
        }
        this.subscribe('timeline');
        this.subscribe('notifications');
        this.emit('connected', {});
      };

      this.ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          if (message.type === 'broadcast') {
            this.emit(message.channel, message.payload);
          } else {
            this.emit(message.type, message.payload);
          }
        } catch {}
      };

      this.ws.onclose = () => {
        this.emit('disconnected', {});
        this.scheduleReconnect();
      };

      this.ws.onerror = () => {
        this.ws?.close();
      };
    } catch {
      this.scheduleReconnect();
    }
  }

  disconnect(): void {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.ws?.close();
    this.ws = null;
  }

  private scheduleReconnect(): void {
    if (this.reconnectTimer) return;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connect(this.userId || undefined);
    }, 3000);
  }

  send(message: any): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    }
  }

  subscribe(channel: string): void {
    this.send({ type: 'subscribe', payload: { channel } });
  }

  unsubscribe(channel: string): void {
    this.send({ type: 'unsubscribe', payload: { channel } });
  }

  on(event: string, handler: MessageHandler): () => void {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, new Set());
    }
    this.handlers.get(event)!.add(handler);
    return () => this.handlers.get(event)?.delete(handler);
  }

  private emit(event: string, data: any): void {
    this.handlers.get(event)?.forEach(handler => handler(data));
  }
}

export const wsClient = new WebSocketClient();

export function useWebSocket(userId?: string) {
  return {
    connect: () => wsClient.connect(userId),
    disconnect: () => wsClient.disconnect(),
    send: (msg: any) => wsClient.send(msg),
    on: (event: string, handler: MessageHandler) => wsClient.on(event, handler),
    subscribe: (channel: string) => wsClient.subscribe(channel),
    unsubscribe: (channel: string) => wsClient.unsubscribe(channel),
  };
}
