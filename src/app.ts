import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/auth.routes';
import errorHandler from './middlewares/errorHandler';
import projectRoutes from './routes/project.routes';

const app = express();

// Middlewares
app.use(helmet()); 
app.use(cors());
app.use(express.json()); 
app.use(morgan('dev')); 

// Rate limiter (100 requests per 15 minutes)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/projects', projectRoutes);

// Health check
app.get('/api/v1/health', (_req, res) => {
  res.status(200).json({ status: 'success', message: 'API is running' });
});


app.use(errorHandler);

export default app;
