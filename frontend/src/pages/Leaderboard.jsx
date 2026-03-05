import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal } from 'lucide-react';
import { leaderboardApi } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const periodLabel = { all: 'All Time', weekly: 'This Week', monthly: 'This Month' };

export default function Leaderboard() {
    const { dark } = useTheme();
    const { user } = useAuth();
    const [period, setPeriod] = useState('all');
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        leaderboardApi.get(period)
            .then(r => setEntries(r.data?.leaderboard || r.data || []))
            .catch(() => setEntries([]))
            .finally(() => setLoading(false));
    }, [period]);

    const rankStyle = [
        'bg-yellow-400 text-yellow-900',
        'bg-gray-300 text-gray-800',
        'bg-orange-400 text-orange-900',
    ];

    return (
        <div className={`min-h-screen pt-20 pb-12 px-4 ${dark ? 'bg-[#0a0f0a]' : 'bg-gradient-to-br from-emerald-50 to-white'}`}>
            <div className="max-w-3xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl mb-4 shadow-lg shadow-yellow-400/30">
                        <Trophy size={28} className="text-white" />
                    </div>
                    <h1 className={`text-3xl font-extrabold ${dark ? 'text-white' : 'text-gray-900'}`}>Leaderboard</h1>
                    <p className={`mt-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Top eco-warriors ranked by points</p>
                </motion.div>

                {/* Period Toggle */}
                <div className={`flex gap-1 p-1 rounded-xl mb-6 w-fit mx-auto ${dark ? 'bg-[#1a221a]' : 'bg-emerald-100'}`}>
                    {Object.entries(periodLabel).map(([key, label]) => (
                        <button
                            key={key}
                            onClick={() => setPeriod(key)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${period === key
                                    ? 'bg-emerald-500 text-white shadow-md'
                                    : dark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-800'
                                }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {/* List */}
                {loading ? (
                    <div className="flex justify-center py-16">
                        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : entries.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-5xl mb-4">🏆</p>
                        <p className={`font-semibold ${dark ? 'text-gray-300' : 'text-gray-600'}`}>No entries yet</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {entries.map((entry, i) => {
                            const isMe = user && entry.userId === user._id;
                            return (
                                <motion.div
                                    key={entry.userId || i}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.04 }}
                                    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all
                    ${isMe
                                            ? 'border-emerald-500 bg-emerald-500/10 shadow-md shadow-emerald-500/20'
                                            : dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'
                                        }`}
                                >
                                    {/* Rank */}
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${rankStyle[i] || (dark ? 'bg-[#2a3a2a] text-gray-300' : 'bg-gray-100 text-gray-600')}`}>
                                        {i + 1}
                                    </div>

                                    {/* Avatar */}
                                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                                        {entry.name?.[0]?.toUpperCase() || '?'}
                                    </div>

                                    {/* Name */}
                                    <div className="flex-1 min-w-0">
                                        <p className={`font-bold text-sm truncate ${dark ? 'text-white' : 'text-gray-900'}`}>
                                            {entry.name} {isMe && <span className="text-emerald-500">(You)</span>}
                                        </p>
                                        <p className={`text-xs ${dark ? 'text-gray-400' : 'text-gray-400'}`}>{entry.scans || 0} scans</p>
                                    </div>

                                    {/* Points */}
                                    <div className="text-right flex-shrink-0">
                                        <p className="font-extrabold text-emerald-500 text-base">{entry.points}</p>
                                        <p className={`text-xs ${dark ? 'text-gray-400' : 'text-gray-400'}`}>points</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
