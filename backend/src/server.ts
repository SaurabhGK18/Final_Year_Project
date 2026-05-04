import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import dataRoutes from './routes/data';
import appointmentRoutes from './routes/appointments';
import bloodBankRoutes from './routes/bloodBank';
import ambulanceRoutes from './routes/ambulance';
import locationRoutes from './routes/location';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Remove ALL middleware that blocks requests
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));
app.use(express.json());

// Simple test route
app.get('/test', (req, res) => {
  res.json({ message: 'Backend is working!', timestamp: new Date().toISOString() });
});

// Routes
app.use('/', authRoutes);
app.use('/', dataRoutes);
app.use('/', appointmentRoutes);
app.use('/', bloodBankRoutes);
app.use('/', ambulanceRoutes);
app.use('/', locationRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(Number(PORT), '0.0.0.0', () => {
  console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🧪 Test endpoint: http://localhost:${PORT}/test`);
});
