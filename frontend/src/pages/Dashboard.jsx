import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Zap, Flame, TreePine, Wind, Medal } from 'lucide-react';
import { dashboardApi } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { ImpactAreaChart, ScansBarChart } from '../components/ImpactChart';
import BadgeCard from '../components/BadgeCard';

const MOCK_AREA = [
    { date: 'Mon', co2Saved: 120 }, { date: 'Tue', co2Saved: 200 },
    { date: 'Wed', co2Saved: 150 }, { date: 'Thu', co2Saved: 340 },
    { date: 'Fri', co2Saved: 280 }, { date: 'Sat', co2Saved: 420 },
    { date: 'Sun', co2Saved: 390 },
];
const MOCK_BARS = [
    { date: 'Mon', scans: 3 }, { date: 'Tue', scans: 5 },
    { date: 'Wed', scans: 2 }, { date: 'Thu', scans: 7 },
    { date: 'Fri', scans: 4 }, { date: 'Sat', scans: 9 },
    { date: 'Sun', scans: 6 },
];

export default function Dashboard() {
    const { user } = useAuth();
    const { dark } = useTheme();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        dashboardApi.getStats()
            .then(r => setStats(r.data))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    const statCards = [
        { label: 'Total Points', value: user?.points || stats?.totalPoints || 0, icon: Zap, color: 'emerald', suffix: 'pts' },
        { label: 'Streak', value: user?.streak || stats?.streak || 0, icon: Flame, color: 'orange', suffix: 'days' },
        { label: 'CO₂ Saved', value: stats?.co2Saved || 1840, icon: Wind, color: 'blue', suffix: 'g' },
        { label: 'Trees Equivalent', value: stats?.treesEquiv || 0, icon: TreePine, color: 'green', suffix: '' },
    ];

    const colorMap = { emerald: 'emerald', orange: 'orange', blue: 'blue', green: 'green' };

    return (
        <div className={`min-h-screen pt-20 pb-12 px-4 ${dark ? 'bg-[#0a0f0a]' : 'bg-gradient-to-br from-emerald-50 to-white'}`}>
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                    <h1 className={`text-3xl font-extrabold ${dark ? 'text-white' : 'text-gray-900'}`}>
                        My Impact 🌿
                    </h1>
                    <p className={`mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                        Track your environmental contribution
                    </p>
                </motion.div>

                {/* Stat Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {statCards.map(({ label, value, icon: Icon, color, suffix }, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            className={`rounded-2xl p-5 border card-hover ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'} shadow-sm`}
                        >
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 bg-${color}-100`}>
                                <Icon size={20} className={`text-${color}-600`} />
                            </div>
                            <p className={`text-2xl font-extrabold ${dark ? 'text-white' : 'text-gray-900'}`}>
                                {value}<span className="text-sm font-normal ml-1 text-gray-400">{suffix}</span>
                            </p>
                            <p className={`text-xs mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Charts */}
                <div className="grid md:grid-cols-2 gap-5 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`rounded-2xl p-5 border ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'} shadow-sm`}
                    >
                        <div className="flex items-center gap-2 mb-3">
                            <Wind size={16} className="text-emerald-500" />
                            <h3 className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>CO₂ Saved This Week</h3>
                        </div>
                        <ImpactAreaChart data={MOCK_AREA} />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className={`rounded-2xl p-5 border ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'} shadow-sm`}
                    >
                        <div className="flex items-center gap-2 mb-3">
                            <Leaf size={16} className="text-emerald-500" />
                            <h3 className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>Daily Scans</h3>
                        </div>
                        <ScansBarChart data={MOCK_BARS} />
                    </motion.div>
                </div>

                {/* Badges */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className={`rounded-2xl p-5 border ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'} shadow-sm`}
                >
                    <div className="flex items-center gap-2 mb-4">
                        <Medal size={16} className="text-yellow-500" />
                        <h3 className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>My Badges</h3>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                        {[
                            { name: 'First Scan', icon: '🔍', description: 'Complete first scan', pointsRequired: 0 },
                            { name: 'Eco Starter', icon: '🌱', description: 'Earn 100 points', pointsRequired: 100 },
                            { name: 'Streak 7', icon: '🔥', description: '7-day streak', pointsRequired: 200 },
                            { name: 'Recycler', icon: '♻️', description: '50 items scanned', pointsRequired: 500 },
                            { name: 'Champion', icon: '🏆', description: '1000 points', pointsRequired: 1000 },
                        ].map((b, i) => (
                            <BadgeCard key={i} badge={b} earned={i < 2} />
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
