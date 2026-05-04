import express from 'express';
import { getAmbulances, requestAmbulance, updateAmbulanceStatus } from '../controllers/ambulanceController';

const router = express.Router();

// GET /ambulances - Get all ambulances
router.get('/ambulances', getAmbulances);

// POST /request-ambulance - Request an ambulance
router.post('/request-ambulance', requestAmbulance);

// PATCH /ambulance/:id/status - Update ambulance status
router.patch('/ambulance/:id/status', updateAmbulanceStatus);

export default router;
