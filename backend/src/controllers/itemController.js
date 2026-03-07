import Item from '../models/Item.js';

// GET /api/items
export const getItems = async (req, res, next) => {
    try {
        const { search, category, page = 1, limit = 20 } = req.query;
        const query = {};
        if (category && category !== 'All') query.category = category;
        if (search) query.$text = { $search: search };
        const items = await Item.find(query)
            .skip((page - 1) * limit)
            .limit(Number(limit))
            .sort('name');
        const total = await Item.countDocuments(query);
        res.json({ items, total, page: Number(page) });
    } catch (err) { next(err); }
};

// GET /api/items/:id
export const getItem = async (req, res, next) => {
    try {
        const item = await Item.findById(req.params.id);
        if (!item) return res.status(404).json({ message: 'Item not found' });
        res.json(item);
    } catch (err) { next(err); }
};

// POST /api/items (admin)
export const createItem = async (req, res, next) => {
    try {
        const item = await Item.create(req.body);
        res.status(201).json(item);
    } catch (err) { next(err); }
};

// PUT /api/items/:id (admin)
export const updateItem = async (req, res, next) => {
    try {
        const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!item) return res.status(404).json({ message: 'Item not found' });
        res.json(item);
    } catch (err) { next(err); }
};

// DELETE /api/items/:id (admin)
export const deleteItem = async (req, res, next) => {
    try {
        await Item.findByIdAndDelete(req.params.id);
        res.json({ message: 'Item deleted' });
    } catch (err) { next(err); }
};
