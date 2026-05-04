import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../types';
import {
  createAppointment,
  getUserAppointments,
  getAdminDashboard,
  updateAppointmentStatus,
  getDoctorDashboard,
} from '../controllers/appointmentController';

const router = Router();

// Patient routes (temporarily removed auth for compatibility)
router.post('/appointment', createAppointment);
router.get('/user_app', getUserAppointments);

// Admin routes (temporarily removed auth for compatibility)
router.get('/admin/', getAdminDashboard);
router.put('/admin/appointment/:appointmentId/status', updateAppointmentStatus);

// Doctor routes (temporarily removed auth for compatibility)
router.get('/doctor/', getDoctorDashboard);

export default router;
