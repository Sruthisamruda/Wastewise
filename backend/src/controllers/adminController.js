import User from '../models/User.js';
import Item from '../models/Item.js';
import City from '../models/City.js';
import Scan from '../models/Scan.js';

// GET /api/admin/stats
export const getStats = async (req, res, next) => {
    try {
        const [totalUsers, totalItems, totalCities, totalScans] = await Promise.all([
            User.countDocuments(),
            Item.countDocuments(),
            City.countDocuments(),
            Scan.countDocuments(),
        ]);
        res.json({ totalUsers, totalItems, totalCities, totalScans });
    } catch (err) { next(err); }
};

// GET /api/admin/users
export const getUsers = async (req, res, next) => {
    try {
        const users = await User.find().select('-password').sort('-createdAt').limit(100);
        res.json({ users });
    } catch (err) { next(err); }
};

// DELETE /api/admin/users/:id
export const deleteUser = async (req, res, next) => {
    try {
        if (req.params.id === req.user._id.toString())
            return res.status(400).json({ message: 'Cannot delete your own account' });
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: 'User deleted' });
    } catch (err) { next(err); }
};
