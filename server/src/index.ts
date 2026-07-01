import express from 'express';
import cors from 'cors';
import http from 'http';
import { Pool } from 'pg';
import { WebSocketServer } from './websocket';

const PORT = parseInt(process.env.PORT || '3001', 10);
const WS_PORT = parseInt(process.env.WS_PORT || '3002', 10);
const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/xclient';
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';

const pool = new Pool({ connectionString: DATABASE_URL, max: 20 });

const app = express();
app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(express.json());

const health = { dbConnected: false, lastPing: new Date() };

async function start() {
  try {
    await pool.query('SELECT 1');
    health.dbConnected = true;
    console.log('PostgreSQL connected');
  } catch (err) {
    console.warn('PostgreSQL not available, running without database:', (err as Error).message);
  }

  const server = http.createServer(app);

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', ...health, uptime: process.uptime() });
  });

  app.get('/api/features', async (req, res) => {
    const userId = req.query.userId as string;
    if (!userId) return res.json({ features: [] });

    try {
      const result = await pool.query(
        'SELECT feature_key, enabled FROM features WHERE user_id = $1',
        [userId]
      );
      res.json({ features: result.rows });
    } catch {
      res.json({ features: [] });
    }
  });

  app.post('/api/features', async (req, res) => {
    const { userId, featureKey, enabled } = req.body;
    if (!userId || !featureKey) return res.status(400).json({ error: 'userId and featureKey required' });

    try {
      await pool.query(
        `INSERT INTO features (user_id, feature_key, enabled)
         VALUES ($1, $2, $3)
         ON CONFLICT (user_id, feature_key)
         DO UPDATE SET enabled = $3`,
        [userId, featureKey, enabled]
      );
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/preferences', async (req, res) => {
    const userId = req.query.userId as string;
    if (!userId) return res.status(400).json({ error: 'userId required' });

    try {
      const result = await pool.query(
        'SELECT * FROM user_preferences WHERE user_id = $1',
        [userId]
      );
      res.json(result.rows[0] || {});
    } catch {
      res.json({});
    }
  });

  app.post('/api/preferences', async (req, res) => {
    const { userId, ...prefs } = req.body;
    if (!userId) return res.status(400).json({ error: 'userId required' });

    try {
      const keys = Object.keys(prefs);
      const values = Object.values(prefs);
      const setClause = keys.map((k, i) => `${k} = $${i + 2}`).join(', ');

      await pool.query(
        `INSERT INTO user_preferences (user_id, ${keys.join(', ')})
         VALUES ($1, ${keys.map((_, i) => `$${i + 2}`).join(', ')})
         ON CONFLICT (user_id)
         DO UPDATE SET ${setClause}, updated_at = NOW()`,
        [userId, ...values]
      );
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/notifications', async (req, res) => {
    const userId = req.query.userId as string;
    if (!userId) return res.status(400).json({ error: 'userId required' });

    try {
      const result = await pool.query(
        'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50',
        [userId]
      );
      res.json({ notifications: result.rows });
    } catch {
      res.json({ notifications: [] });
    }
  });

  app.post('/api/notifications/read', async (req, res) => {
    const { notificationId } = req.body;
    try {
      await pool.query('UPDATE notifications SET read = true WHERE id = $1', [notificationId]);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  server.listen(PORT, () => {
    console.log(`REST API running on http://localhost:${PORT}`);
  });

  const wss = new WebSocketServer(WS_PORT, pool);
  wss.start();
}

start().catch(console.error);

export { app, pool };
