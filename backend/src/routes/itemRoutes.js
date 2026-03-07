import { Router } from 'express';
import { getItems, getItem, createItem, updateItem, deleteItem } from '../controllers/itemController.js';
import { protect } from '../middleware/auth.js';
import { adminOnly } from '../middleware/auth.js';

const router = Router();
router.get('/', getItems);
router.get('/:id', getItem);
router.post('/', protect, adminOnly, createItem);
router.put('/:id', protect, adminOnly, updateItem);
router.delete('/:id', protect, adminOnly, deleteItem);
export default router;
