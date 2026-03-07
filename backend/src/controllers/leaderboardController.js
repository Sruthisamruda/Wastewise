import User from '../models/User.js';
import Scan from '../models/Scan.js';

// GET /api/leaderboard?period=all|weekly|monthly
export const getLeaderboard = async (req, res, next) => {
    try {
        const { period = 'all' } = req.query;

        if (period === 'all') {
            const users = await User.find({ role: 'user' })
                .select('name points totalScans')
                .sort('-points')
                .limit(50);
            const leaderboard = users.map((u, i) => ({
                rank: i + 1,
                userId: u._id,
                name: u.name,
                points: u.points,
                scans: u.totalScans,
            }));
            return res.json({ leaderboard, period });
        }

        // Weekly or monthly — aggregate from scans
        const days = period === 'weekly' ? 7 : 30;
        const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

        const agg = await Scan.aggregate([
            { $match: { createdAt: { $gte: since } } },
            { $group: { _id: '$user', points: { $sum: '$pointsEarned' }, scans: { $sum: 1 } } },
            { $sort: { points: -1 } },
            { $limit: 50 },
            { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } },
            { $unwind: '$user' },
            { $project: { userId: '$_id', name: '$user.name', points: 1, scans: 1 } },
        ]);

        const leaderboard = agg.map((e, i) => ({ ...e, rank: i + 1 }));
        res.json({ leaderboard, period });
    } catch (err) { next(err); }
};
