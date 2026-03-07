import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../src/models/User.js';
import Item from '../src/models/Item.js';
import City from '../src/models/City.js';
import Badge from '../src/models/Badge.js';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/wastewise';

const badges = [
    { name: 'First Scan', icon: '🔍', description: 'Complete your very first scan', scansRequired: 1 },
    { name: 'Eco Starter', icon: '🌱', description: 'Earn 100 points', pointsRequired: 100 },
    { name: 'Streak 3', icon: '🔥', description: 'Maintain a 3-day streak', streakRequired: 3 },
    { name: 'Streak 7', icon: '🌟', description: 'Maintain a 7-day streak', streakRequired: 7 },
    { name: 'Recycler Pro', icon: '♻️', description: 'Complete 50 scans', scansRequired: 50 },
    { name: 'Green Champion', icon: '🏆', description: 'Earn 1000 points', pointsRequired: 1000 },
    { name: 'Earth Saver', icon: '🌍', description: 'Earn 5000 points', pointsRequired: 5000 },
];

const items = [
    { name: 'Plastic Water Bottle', aliases: ['plastic bottle', 'bottle', 'pet bottle', 'water bottle'], category: 'Plastic', recyclable: true, instructions: 'Rinse the bottle, remove the cap and label if possible, then place in the blue recycling bin.', description: 'Single-use PET plastic water bottle', points: 10, co2SavedPerItem: 82 },
    { name: 'Aluminum Can', aliases: ['can', 'beer can', 'soda can', 'tin can', 'aluminum'], category: 'Metal', recyclable: true, instructions: 'Rinse the can thoroughly and place it in the metal recycling bin. Do not crush it.', description: 'Aluminum beverage can', points: 15, co2SavedPerItem: 170 },
    { name: 'Cardboard Box', aliases: ['cardboard', 'box', 'carton', 'packaging'], category: 'Paper', recyclable: true, instructions: 'Flatten the box and remove any tape or staples. Place in the paper/cardboard recycling bin.', description: 'Corrugated cardboard packaging', points: 8, co2SavedPerItem: 50 },
    { name: 'Glass Bottle', aliases: ['glass', 'glass bottle', 'wine bottle', 'jar'], category: 'Glass', recyclable: true, instructions: 'Rinse out the bottle and remove the lid. Place in the glass recycling bin by color if required.', description: 'Glass beverage bottle or jar', points: 12, co2SavedPerItem: 120 },
    { name: 'Newspaper', aliases: ['newspaper', 'paper', 'magazine', 'flyer'], category: 'Paper', recyclable: true, instructions: 'Bundle newspapers together and place in the paper recycling bin. Keep dry.', description: 'Printed newspaper or magazine', points: 5, co2SavedPerItem: 30 },
    { name: 'Plastic Bag', aliases: ['plastic bag', 'shopping bag', 'carrier bag'], category: 'Plastic', recyclable: false, instructions: 'Plastic bags are NOT recyclable in curbside bins. Return to store drop-off points or reuse them.', description: 'Single-use plastic shopping bag', points: 5, co2SavedPerItem: 0 },
    { name: 'Smartphone', aliases: ['phone', 'mobile', 'iphone', 'android', 'cell phone', 'smartphone'], category: 'Electronic', recyclable: true, instructions: 'Take to an authorized e-waste recycling center. Do not throw in regular bins — contains hazardous materials.', description: 'Old or broken smartphone', points: 50, co2SavedPerItem: 500 },
    { name: 'Battery', aliases: ['battery', 'batteries', 'aa battery', 'lithium battery'], category: 'Hazardous', recyclable: true, instructions: 'Never put batteries in regular trash. Drop off at designated battery collection points in stores.', description: 'Household battery (AA, AAA, etc.)', points: 20, co2SavedPerItem: 200 },
    { name: 'Food Scraps', aliases: ['food', 'organic', 'fruit', 'vegetable', 'compost', 'banana peel', 'apple'], category: 'Organic', recyclable: true, instructions: 'Place in the green compost/organics bin. Can also be home composted.', description: 'Food scraps and organic waste', points: 8, co2SavedPerItem: 60 },
    { name: 'Laptop', aliases: ['laptop', 'computer', 'macbook', 'notebook', 'pc'], category: 'Electronic', recyclable: true, instructions: 'Wipe personal data first, then take to an e-waste recycling facility or manufacturer take-back program.', description: 'Laptop computer', points: 60, co2SavedPerItem: 800 },
    { name: 'Pizza Box', aliases: ['pizza box', 'greasy cardboard'], category: 'Paper', recyclable: false, instructions: 'Greasy pizza boxes cannot be recycled. Tear off any clean sections for recycling; put the greasy parts in general waste or compost.', description: 'Food-contaminated cardboard box', points: 3, co2SavedPerItem: 0 },
    { name: 'Steel Tin Can', aliases: ['tin', 'tin can', 'food can', 'soup can', 'steel can'], category: 'Metal', recyclable: true, instructions: 'Rinse out, remove the lid (keep it inside the can), and place in the metal recycling bin.', description: 'Steel food tin or soup can', points: 12, co2SavedPerItem: 140 },
];

const cities = [
    {
        name: 'New York', country: 'USA',
        rules: 'NYC has curbside recycling for metal, glass, plastic, and mixed paper. Use clear bags for recyclables. E-waste must be collected by DSNY or dropped at special sites.',
        bins: [
            { label: 'Blue Bin', color: '#3b82f6', accepts: 'Metal, glass, plastics, cartons' },
            { label: 'Green Bin', color: '#22c55e', accepts: 'Mixed paper, cardboard' },
            { label: 'Black Bin', color: '#1f2937', accepts: 'General garbage' },
        ],
    },
    {
        name: 'London', country: 'UK',
        rules: 'London uses a dual-stream system under each borough. Use blue bags/bins for dry recyclables (paper, cardboard, plastic bottles, metal, glass). Food waste goes in the brown caddy. No plastic bags in recycling.',
        bins: [
            { label: 'Blue Bin', color: '#3b82f6', accepts: 'Paper, cardboard, plastic bottles, cans, glass' },
            { label: 'Brown Caddy', color: '#a16207', accepts: 'Food waste' },
            { label: 'Grey Bin', color: '#6b7280', accepts: 'General waste' },
        ],
    },
    {
        name: 'Berlin', country: 'Germany',
        rules: 'Germany uses strict bin separation. The Gelbe Sack (yellow bag) is for packaging. Blue bin for paper, green for glass, brown for organic. Electronics go to dedicated Wertstoffhof centres.',
        bins: [
            { label: 'Yellow Bag', color: '#eab308', accepts: 'Packaging: plastics, metal, composite materials' },
            { label: 'Blue Bin', color: '#3b82f6', accepts: 'Paper and cardboard' },
            { label: 'Green Bin', color: '#22c55e', accepts: 'Glass (by color)' },
            { label: 'Brown Bin', color: '#a16207', accepts: 'Organic / food waste' },
            { label: 'Black Bin', color: '#1f2937', accepts: 'Residual / general waste' },
        ],
    },
    {
        name: 'Tokyo', country: 'Japan',
        rules: 'Tokyo has one of the world\'s strictest sorting systems. Burnable waste (moeru gomi) twice/week, non-burnable once/fortnight, plastic separately, and oversized waste by appointment. Check your ward schedule.',
        bins: [
            { label: 'Burnable (Red)', color: '#ef4444', accepts: 'Food scraps, paper, wood, rubber, leather' },
            { label: 'Non-burnable (Blue)', color: '#3b82f6', accepts: 'Metal, glass, ceramics, small appliances' },
            { label: 'Plastic (Yellow)', color: '#eab308', accepts: 'Plastic containers, bottles, packaging' },
        ],
    },
];

async function seed() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('🌱 Connected to MongoDB — seeding data...\n');

        // Clear existing data
        await Promise.all([
            User.deleteMany(),
            Item.deleteMany(),
            City.deleteMany(),
            Badge.deleteMany(),
        ]);
        console.log('🗑️  Cleared existing data');

        // Seed badges
        await Badge.insertMany(badges);
        console.log(`✅ Seeded ${badges.length} badges`);

        // Seed items
        await Item.insertMany(items);
        console.log(`✅ Seeded ${items.length} recyclable items`);

        // Seed cities
        await City.insertMany(cities);
        console.log(`✅ Seeded ${cities.length} cities`);

        // Seed admin user
        await User.create({
            name: 'Admin',
            email: 'admin@wastewise.com',
            password: 'admin123',
            role: 'admin',
            points: 9999,
            streak: 30,
            totalScans: 200,
        });
        console.log('✅ Admin user created');

        // Seed demo user
        await User.create({
            name: 'Demo User',
            email: 'demo@wastewise.com',
            password: 'demo1234',
            role: 'user',
            points: 350,
            streak: 5,
            totalScans: 28,
            city: 'New York',
        });
        console.log('✅ Demo user created');

        console.log('\n🎉 Seed complete!\n');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('🔑 LOGIN CREDENTIALS');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('👑 ADMIN   → admin@wastewise.com  / admin123');
        console.log('👤 USER    → demo@wastewise.com   / demo1234');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        process.exit(0);
    } catch (err) {
        console.error('❌ Seed failed:', err.message);
        process.exit(1);
    }
}

seed();
