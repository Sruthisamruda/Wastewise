import { Router } from 'express';
import { getCities, getCity, createCity, updateCity, deleteCity } from '../controllers/cityController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = Router();
router.get('/', getCities);
router.get('/:id', getCity);
router.post('/', protect, adminOnly, createCity);
router.put('/:id', protect, adminOnly, updateCity);
router.delete('/:id', protect, adminOnly, deleteCity);
export default router;
