import mongoose from 'mongoose';

const scanSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item' },
    itemName: { type: String }, // fallback if item not matched
    labels: [String], // raw Vision API labels
    confidence: { type: Number, default: 0 },
    pointsEarned: { type: Number, default: 0 },
    co2Saved: { type: Number, default: 0 },
    recyclable: { type: Boolean },
    imageSize: { type: Number }, // bytes
    city: { type: mongoose.Schema.Types.ObjectId, ref: 'City' },
}, { timestamps: true });

export default mongoose.model('Scan', scanSchema);
