// src/app.ts
import express, { Application } from 'express';
import schedulingRoutes from './routes/scheduling.routes';
import { errorHandler } from './middlewares/errorHandler.middleware';

const app: Application = express();

// Middlewares
app.use(express.json());

// Routes
app.use('/api/v1/scheduling', schedulingRoutes);

// Global Error Handler
app.use(errorHandler);

export default app;