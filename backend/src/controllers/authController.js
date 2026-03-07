import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const signToken = (id) =>
    jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' });

// POST /api/auth/register
export const register = async (req, res, next) => {
    try {
        const { name, email, password, city } = req.body;
        if (!name || !email || !password)
            return res.status(400).json({ message: 'Name, email and password are required' });
        const exists = await User.findOne({ email });
        if (exists) return res.status(400).json({ message: 'Email already in use' });
        const user = await User.create({ name, email, password, city });
        const token = signToken(user._id);
        res.status(201).json({
            token,
            user: { _id: user._id, name: user.name, email: user.email, role: user.role, points: user.points, city: user.city },
        });
    } catch (err) { next(err); }
};

// POST /api/auth/login
export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(400).json({ message: 'Email and password are required' });
        const user = await User.findOne({ email }).select('+password');
        if (!user || !(await user.comparePassword(password)))
            return res.status(401).json({ message: 'Invalid email or password' });
        const token = signToken(user._id);
        res.json({
            token,
            user: { _id: user._id, name: user.name, email: user.email, role: user.role, points: user.points, streak: user.streak, city: user.city },
        });
    } catch (err) { next(err); }
};

// GET /api/auth/profile
export const getProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id).populate('badges');
        res.json(user);
    } catch (err) { next(err); }
};

// PUT /api/auth/profile
export const updateProfile = async (req, res, next) => {
    try {
        const { name, city } = req.body;
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { name, city },
            { new: true, runValidators: true }
        ).populate('badges');
        res.json(user);
    } catch (err) { next(err); }
};
