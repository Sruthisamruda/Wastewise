import Item from '../models/Item.js';

// In-memory simple cache: label -> item
const cache = new Map();

/**
 * Try to match Vision API labels against our Item database.
 * Falls back to a mock result when no Google credentials are set.
 */
export async function analyzeImage(imageBuffer) {
    // ------- MOCK MODE (no Google Cloud credentials) -------
    const hasCreds =
        process.env.GOOGLE_APPLICATION_CREDENTIALS ||
        process.env.GOOGLE_VISION_API_KEY;

    let labels = [];

    if (!hasCreds) {
        // Return a plausible mock so the app still works for demo
        labels = ['Plastic bottle', 'Bottle', 'Plastic', 'Container', 'Recycling'];
        console.log('⚠️  Vision API: running in MOCK mode (no credentials set)');
    } else {
        try {
            const vision = await import('@google-cloud/vision');
            const client = new vision.ImageAnnotatorClient();
            const [result] = await client.labelDetection({ image: { content: imageBuffer } });
            labels = result.labelAnnotations
                .filter(l => l.score >= 0.6)
                .map(l => l.description);
        } catch (err) {
            console.error('Vision API error:', err.message);
            labels = ['Unknown'];
        }
    }

    // Match labels to DB items
    const matched = await matchLabelsToItem(labels);
    const confidence = hasCreds ? 0.88 : 0.75; // mock confidence

    return { labels, item: matched, confidence };
}

async function matchLabelsToItem(labels) {
    for (const label of labels) {
        const key = label.toLowerCase();
        if (cache.has(key)) return cache.get(key);

        // Exact name or alias match first
        let item = await Item.findOne({
            $or: [
                { name: { $regex: new RegExp(key, 'i') } },
                { aliases: key },
            ],
        });

        // Fallback: text search
        if (!item) {
            const results = await Item.find({ $text: { $search: label } }).limit(1);
            item = results[0] || null;
        }

        if (item) {
            cache.set(key, item);
            return item;
        }
    }
    return null; // no match
}
