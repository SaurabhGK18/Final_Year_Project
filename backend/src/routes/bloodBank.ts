import express from 'express';
import { getBloodStock, updateBloodStock } from '../controllers/bloodBankController';

const router = express.Router();

// GET /blood-stock - Get all blood stocks
router.get('/blood-stock', getBloodStock);

// POST /update-blood - Update blood stock
router.post('/update-blood', updateBloodStock);

export default router;
