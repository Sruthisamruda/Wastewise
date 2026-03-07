import User from '../models/User.js';
import Badge from '../models/Badge.js';

/**
 * Award points for a scan, update streak, and check badge unlocks.
 */
export async function awardPoints(userId, item) {
    const user = await User.findById(userId);
    if (!user) return { pointsEarned: 0 };

    const pts = item?.points || 10;
    const co2 = item?.co2SavedPerItem || 100;

    // Update points and impact
    user.points += pts;
    user.totalScans += 1;
    user.co2Saved += co2;
    user.treesEquiv = Math.floor(user.co2Saved / 21000); // ~21kg CO2 per tree/year

    // Streak logic
    const now = new Date();
    const last = user.lastScanDate;
    if (last) {
        const daysDiff = Math.floor((now - last) / (1000 * 60 * 60 * 24));
        if (daysDiff === 1) {
            user.streak += 1; // consecutive day
        } else if (daysDiff > 1) {
            user.streak = 1; // reset
        }
        // daysDiff === 0 → same day, no streak change
    } else {
        user.streak = 1; // first scan
    }
    user.lastScanDate = now;

    // Badge check
    const newBadges = await checkAndAwardBadges(user);

    await user.save();
    return { pointsEarned: pts, newBadges, updatedUser: user };
}

async function checkAndAwardBadges(user) {
    const allBadges = await Badge.find();
    const earnedIds = user.badges.map(b => b.toString());
    const newBadges = [];

    for (const badge of allBadges) {
        if (earnedIds.includes(badge._id.toString())) continue;

        const pointsOk = !badge.pointsRequired || user.points >= badge.pointsRequired;
        const scansOk = !badge.scansRequired || user.totalScans >= badge.scansRequired;
        const streakOk = !badge.streakRequired || user.streak >= badge.streakRequired;

        if (pointsOk && scansOk && streakOk) {
            user.badges.push(badge._id);
            newBadges.push(badge);
        }
    }
    return newBadges;
}
