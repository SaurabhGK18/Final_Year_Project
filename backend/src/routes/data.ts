import { Router } from 'express';
import { getHospitals, getSpecialities, getDoctors, getTimeSlots } from '../controllers/dataController';

const router = Router();

router.get('/get-hospitals', getHospitals);
router.get('/get-specialities', getSpecialities);
router.get('/get-doctors', getDoctors);
router.get('/get-slots', getTimeSlots);

export default router;
