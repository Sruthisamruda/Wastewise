import Scan from '../models/Scan.js';
import User from '../models/User.js';

// GET /api/dashboard
export const getDashboardStats = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id).populate('badges');

        // Last 7 days scan breakdown
        const weekly = await Scan.aggregate([
            { $match: { user: req.user._id, createdAt: { $gte: new Date(Date.now() - 7 * 864e5) } } },
            {
                $group: {
                    _id: { $dateToString: { format: '%a', date: '$createdAt' } },
                    scans: { $sum: 1 },
                    co2Saved: { $sum: '$co2Saved' },
                },
            },
            { $sort: { '_id': 1 } },
        ]);

        res.json({
            totalPoints: user.points,
            streak: user.streak,
            totalScans: user.totalScans,
            co2Saved: user.co2Saved,
            treesEquiv: user.treesEquiv,
            badges: user.badges,
            weekly,
        });
    } catch (err) { next(err); }
};
