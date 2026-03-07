import City from '../models/City.js';

export const getCities = async (req, res, next) => {
    try {
        const cities = await City.find().sort('name');
        res.json({ cities });
    } catch (err) { next(err); }
};

export const getCity = async (req, res, next) => {
    try {
        const city = await City.findById(req.params.id);
        if (!city) return res.status(404).json({ message: 'City not found' });
        res.json(city);
    } catch (err) { next(err); }
};

export const createCity = async (req, res, next) => {
    try {
        const city = await City.create(req.body);
        res.status(201).json(city);
    } catch (err) { next(err); }
};

export const updateCity = async (req, res, next) => {
    try {
        const city = await City.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!city) return res.status(404).json({ message: 'City not found' });
        res.json(city);
    } catch (err) { next(err); }
};

export const deleteCity = async (req, res, next) => {
    try {
        await City.findByIdAndDelete(req.params.id);
        res.json({ message: 'City deleted' });
    } catch (err) { next(err); }
};
