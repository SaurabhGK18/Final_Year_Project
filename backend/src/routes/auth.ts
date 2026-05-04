import { Router } from 'express';
import { userLogin, adminLogin, userRegister } from '../controllers/authController';

const router = Router();

router.post('/user_login', userLogin);
router.post('/admin_login', adminLogin);
router.post('/user_register', userRegister);

export default router;
