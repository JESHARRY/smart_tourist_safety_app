import { Router } from 'express';
import { register, registerValidators, login, loginValidators } from '../controllers/authController.js';
import { createTourist, createTouristValidators, getTourist, getTouristValidators } from '../controllers/touristController.js';
import { createLocation, locationValidators } from '../controllers/locationController.js';
import { createPanic, listAlerts, panicValidators, listAlertsValidators } from '../controllers/alertController.js';
import { mintTourist, mintValidators } from '../controllers/blockchainController.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

const router = Router();

router.post('/auth/register', registerValidators, register);
router.post('/auth/login', loginValidators, login);

router.post('/tourists', requireAuth, requireRole('admin'), createTouristValidators, createTourist);
router.get('/tourists/:id', requireAuth, getTouristValidators, getTourist);

router.post('/location', requireAuth, locationValidators, createLocation);

router.post('/alert/panic', requireAuth, panicValidators, createPanic);
router.get('/alerts', requireAuth, requireRole('admin'), listAlertsValidators, listAlerts);

router.post('/blockchain/mint', requireAuth, requireRole('admin'), mintValidators, mintTourist);

export default router;


