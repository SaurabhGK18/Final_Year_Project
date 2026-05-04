import express from 'express';
import { getNearestHospitals, getHospitalCoordinates } from '../controllers/locationController';

const router = express.Router();

// GET /nearest-hospitals?lat=&lng= - Get nearest hospitals
router.get('/nearest-hospitals', getNearestHospitals);

// GET /hospital-coordinates - Get all hospital coordinates
router.get('/hospital-coordinates', getHospitalCoordinates);

export default router;
