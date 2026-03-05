import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ChevronRight } from 'lucide-react';
import { cityApi } from '../api/services';
import { useTheme } from '../context/ThemeContext';

export default function City() {
    const { dark } = useTheme();
    const [cities, setCities] = useState([]);
    const [selected, setSelected] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        cityApi.getAll()
            .then(r => { const data = r.data?.cities || r.data || []; setCities(data); if (data.length) setSelected(data[0]); })
            .catch(() => setCities([]))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className={`min-h-screen pt-20 pb-12 px-4 ${dark ? 'bg-[#0a0f0a]' : 'bg-gradient-to-br from-emerald-50 to-white'}`}>
            <div className="max-w-5xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                    <h1 className={`text-3xl font-extrabold mb-2 ${dark ? 'text-white' : 'text-gray-900'}`}>City Rules 📍</h1>
                    <p className={dark ? 'text-gray-400' : 'text-gray-500'}>Recycling guidelines specific to your city</p>
                </motion.div>

                {loading ? (
                    <div className="flex justify-center py-16">
                        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : cities.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-5xl mb-4">🏙️</p>
                        <p className={`font-semibold ${dark ? 'text-gray-300' : 'text-gray-600'}`}>No cities added yet</p>
                    </div>
                ) : (
                    <div className="flex gap-5 flex-col md:flex-row">
                        {/* City List */}
                        <div className={`md:w-64 rounded-2xl border overflow-hidden flex-shrink-0 ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'} shadow-sm`}>
                            {cities.map((city) => (
                                <button
                                    key={city._id}
                                    onClick={() => setSelected(city)}
                                    className={`w-full text-left px-4 py-3.5 flex items-center justify-between border-b transition-all
                    ${dark ? 'border-[#2a3a2a]' : 'border-emerald-50'}
                    ${selected?._id === city._id
                                            ? 'bg-emerald-500 text-white'
                                            : dark ? 'hover:bg-[#2a3a2a] text-gray-300' : 'hover:bg-emerald-50 text-gray-700'
                                        }`}
                                >
                                    <div className="flex items-center gap-2">
                                        <MapPin size={15} />
                                        <span className="text-sm font-medium">{city.name}</span>
                                    </div>
                                    <ChevronRight size={14} />
                                </button>
                            ))}
                        </div>

                        {/* City Details */}
                        {selected && (
                            <motion.div
                                key={selected._id}
                                initial={{ opacity: 0, x: 16 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={`flex-1 rounded-2xl p-6 border ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'} shadow-sm`}
                            >
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="bg-emerald-100 text-emerald-600 rounded-xl p-3">
                                        <MapPin size={22} />
                                    </div>
                                    <div>
                                        <h2 className={`text-xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>{selected.name}</h2>
                                        {selected.country && <p className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{selected.country}</p>}
                                    </div>
                                </div>

                                {selected.rules && (
                                    <div className={`rounded-xl p-4 mb-4 ${dark ? 'bg-[#0a0f0a]' : 'bg-emerald-50'}`}>
                                        <p className={`text-xs font-bold uppercase tracking-wide mb-2 ${dark ? 'text-emerald-400' : 'text-emerald-700'}`}>
                                            General Rules
                                        </p>
                                        <p className={`text-sm leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{selected.rules}</p>
                                    </div>
                                )}

                                {selected.bins && selected.bins.length > 0 && (
                                    <div>
                                        <p className={`text-xs font-bold uppercase tracking-wide mb-3 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                                            Bin Categories
                                        </p>
                                        <div className="grid sm:grid-cols-2 gap-3">
                                            {selected.bins.map((bin, i) => (
                                                <div key={i} className={`rounded-xl p-3 border ${dark ? 'border-[#2a3a2a] bg-[#111811]' : 'border-emerald-100 bg-emerald-50/50'}`}>
                                                    <p className="font-bold text-sm" style={{ color: bin.color || '#10b981' }}>
                                                        {bin.color ? `● ` : ''}{bin.label}
                                                    </p>
                                                    <p className={`text-xs mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{bin.accepts}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
