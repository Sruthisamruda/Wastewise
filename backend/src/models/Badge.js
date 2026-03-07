import mongoose from 'mongoose';

const badgeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    icon: { type: String, default: '🏅' },
    pointsRequired: { type: Number, default: 0 },
    scansRequired: { type: Number, default: 0 },
    streakRequired: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Badge', badgeSchema);
