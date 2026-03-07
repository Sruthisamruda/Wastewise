import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    aliases: [{ type: String, lowercase: true }],
    category: {
        type: String,
        required: true,
        enum: ['Plastic', 'Glass', 'Metal', 'Paper', 'Organic', 'Electronic', 'Hazardous', 'Other'],
    },
    recyclable: { type: Boolean, default: true },
    instructions: { type: String, required: true },
    description: { type: String },
    points: { type: Number, default: 10 },
    co2SavedPerItem: { type: Number, default: 100 }, // grams
    imageUrl: { type: String },
}, { timestamps: true });

// Full-text index for search
itemSchema.index({ name: 'text', aliases: 'text', description: 'text' });

export default mongoose.model('Item', itemSchema);
