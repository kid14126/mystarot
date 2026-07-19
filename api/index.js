/**
 * Vercel serverless entry — reuses Express app routes under /api/*
 */
import express from 'express';
import cors from 'cors';
import readingRoutes from '../server/routes/reading.js';

const app = express();
app.use(cors({ origin: true }));
app.use(express.json({ limit: '100kb' }));
app.use('/api', readingRoutes);

export default app;
