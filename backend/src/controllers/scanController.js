import { analyzeImage } from '../services/visionService.js';
import { awardPoints } from '../services/pointsService.js';
import Scan from '../models/Scan.js';
import City from '../models/City.js';

// POST /api/scan
export const scanImage = async (req, res, next) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'No image uploaded' });

        // Analyze with Vision API (or mock)
        const { labels, item, confidence } = await analyzeImage(req.file.buffer);

        // Find user's city rules
        let city = null;
        if (req.user?.city) {
            city = await City.findOne({ name: { $regex: new RegExp(req.user.city, 'i') } });
        }

        // Award points if logged in and item found
        let pointsEarned = 0;
        let newBadges = [];
        if (req.user && item) {
            const result = await awardPoints(req.user._id, item);
            pointsEarned = result.pointsEarned;
            newBadges = result.newBadges || [];
        }

        // Save scan record
        if (req.user) {
            await Scan.create({
                user: req.user._id,
                item: item?._id,
                itemName: item?.name || labels[0] || 'Unknown',
                labels,
                confidence,
                pointsEarned,
                co2Saved: item?.co2SavedPerItem || 0,
                recyclable: item?.recyclable,
                imageSize: req.file.size,
                city: city?._id,
            });
        }

        res.json({
            item,
            labels,
            confidence,
            pointsEarned,
            newBadges,
            city: city || null,
        });
    } catch (err) { next(err); }
};

// GET /api/scan/history
export const getScanHistory = async (req, res, next) => {
    try {
        const scans = await Scan.find({ user: req.user._id })
            .sort('-createdAt')
            .limit(20)
            .populate('item', 'name category recyclable')
            .populate('city', 'name');
        res.json(scans);
    } catch (err) { next(err); }
};
