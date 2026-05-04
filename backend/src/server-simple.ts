import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 5001;

// Remove ALL blocking middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));
app.use(express.json());

// Test routes
app.get('/test', (req, res) => {
  res.json({ message: 'Backend is working!', timestamp: new Date().toISOString() });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Simple auth endpoints
app.post('/admin_login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'admin@mediqueu.com' && password === 'admin123') {
    res.json({
      token: 'mock-admin-token-123',
      role: 'ADMIN',
      user: { id: '1', name: 'System Admin', email: 'admin@mediqueu.com' }
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.post('/user_login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'patient@mediqueu.com' && password === 'patient123') {
    res.json({
      token: 'mock-patient-token-123',
      role: 'PATIENT',
      user: { id: '2', name: 'John Doe', email: 'patient@mediqueu.com' }
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.get('/get-hospitals', (req, res) => {
  res.json([
    { id: '1', name: 'City General Hospital' },
    { id: '2', name: 'Memorial Medical Center' },
    { id: '3', name: 'St. Mary\'s Hospital' }
  ]);
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 SIMPLE Server running on http://0.0.0.0:${PORT}`);
  console.log(`📊 Health: http://localhost:${PORT}/health`);
  console.log(`🧪 Test: http://localhost:${PORT}/test`);
});
