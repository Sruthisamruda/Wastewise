import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search as SearchIcon, Filter } from 'lucide-react';
import { itemApi } from '../api/services';
import { useTheme } from '../context/ThemeContext';
import ItemCard from '../components/ItemCard';

const CATEGORIES = ['All', 'Plastic', 'Glass', 'Metal', 'Paper', 'Organic', 'Electronic', 'Hazardous'];

export default function Search() {
    const { dark } = useTheme();
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('All');
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchItems = async () => {
        setLoading(true);
        try {
            const params = {};
            if (query) params.search = query;
            if (category !== 'All') params.category = category;
            const res = await itemApi.getAll(params);
            setItems(res.data?.items || res.data || []);
        } catch {
            setItems([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchItems(); }, [category]);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchItems();
    };

    return (
        <div className={`min-h-screen pt-20 pb-12 px-4 ${dark ? 'bg-[#0a0f0a]' : 'bg-gradient-to-br from-emerald-50 to-white'}`}>
            <div className="max-w-4xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                    <h1 className={`text-3xl font-extrabold mb-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
                        Search Items 🔍
                    </h1>
                    <p className={dark ? 'text-gray-400' : 'text-gray-500'}>
                        Find recycling instructions for any item
                    </p>
                </motion.div>

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="flex gap-3 mb-5">
                    <div className="flex-1 relative">
                        <SearchIcon size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-400" />
                        <input
                            type="text"
                            placeholder="Search items... (e.g. plastic bottle, newspaper)"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="input-field pl-10"
                        />
                    </div>
                    <button type="submit" className="btn-primary px-5">Search</button>
                </form>

                {/* Category Filters */}
                <div className="flex gap-2 flex-wrap mb-6">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setCategory(cat)}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${category === cat
                                    ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/30'
                                    : dark ? 'border-[#2a3a2a] text-gray-400 hover:border-emerald-600' : 'border-emerald-200 text-gray-600 hover:border-emerald-400'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Results */}
                {loading ? (
                    <div className="flex justify-center py-16">
                        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : items.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-5xl mb-4">📭</p>
                        <p className={`font-semibold ${dark ? 'text-gray-300' : 'text-gray-600'}`}>No items found</p>
                        <p className={`text-sm mt-1 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>Try a different search or category</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 gap-4">
                        {items.map((item) => (
                            <ItemCard key={item._id} item={item} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
