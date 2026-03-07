import mongoose from 'mongoose';

const citySchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    country: { type: String, default: '' },
    rules: { type: String, default: '' },
    website: { type: String },
    bins: [{
        label: String,
        color: String,
        accepts: String,
    }],
    collectionSchedule: { type: String },
}, { timestamps: true });

export default mongoose.model('City', citySchema);
