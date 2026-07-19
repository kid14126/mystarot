import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import readingRoutes from './routes/reading.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Load .env from monorepo root (or server/) so either layout works
dotenv.config({ path: path.join(__dirname, '../.env') });
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: true }));
app.use(express.json({ limit: '100kb' }));

app.use('/api', readingRoutes);

// Production: serve Vite build
const distPath = path.join(__dirname, '../client/dist');
app.use(express.static(distPath));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) next();
  });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🔮 Tarot server listening on http://localhost:${PORT}`);
  console.log(
    `   AI: ${process.env.XAI_API_KEY ? 'Grok (XAI_API_KEY set)' : 'no XAI key'} | provider=${process.env.AI_PROVIDER || 'auto'}`,
  );
});

export default app;
