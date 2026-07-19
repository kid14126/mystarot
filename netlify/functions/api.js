/**
 * Netlify Functions adapter for Express routes.
 * Invoked as /.netlify/functions/api/*
 */
import express from 'express';
import cors from 'cors';
import serverless from 'serverless-http';
import readingRoutes from '../../server/routes/reading.js';

const app = express();
app.use(cors({ origin: true }));
app.use(express.json({ limit: '100kb' }));
app.use('/api', readingRoutes);

// Netlify rewrite: /api/reading -> /.netlify/functions/api/reading
// Also accept bare function path
app.use('/', readingRoutes);

export const handler = serverless(app);
