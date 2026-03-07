import { Router } from 'express';
import { scanImage, getScanHistory } from '../controllers/scanController.js';
import { protect } from '../middleware/auth.js';
import { scanLimiter } from '../middleware/rateLimiter.js';
import upload from '../middleware/upload.js';

const router = Router();
// Allow scan without auth (won't earn points), but require auth for history
router.post('/', scanLimiter, (req, res, next) => {
    // Optionally attach user if token present
    const auth = req.headers.authorization;
    if (auth?.startsWith('Bearer ')) {
        import('../middleware/auth.js').then(({ protect }) => protect(req, res, next)).catch(next);
    } else {
        next();
    }
}, upload.single('image'), scanImage);

router.get('/history', protect, getScanHistory);
export default router;
