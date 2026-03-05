import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function BadgeCard({ badge, earned = false }) {
    const { dark } = useTheme();

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`relative rounded-2xl p-4 border text-center card-hover transition-all ${earned
                    ? dark ? 'bg-emerald-900/30 border-emerald-700' : 'bg-emerald-50 border-emerald-200'
                    : dark ? 'bg-[#1a221a] border-[#2a3a2a] opacity-50 grayscale' : 'bg-gray-50 border-gray-200 opacity-50 grayscale'
                }`}
        >
            {earned && (
                <div className="absolute -top-2 -right-2 bg-emerald-500 rounded-full w-5 h-5 flex items-center justify-center text-white text-xs shadow-md">
                    ✓
                </div>
            )}
            <div className="text-4xl mb-2">{badge?.icon || '🏅'}</div>
            <h4 className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>{badge?.name}</h4>
            <p className={`text-xs mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{badge?.description}</p>
            {badge?.pointsRequired && (
                <span className={`mt-2 inline-block badge-pill text-xs ${dark ? 'bg-[#2a3a2a] text-emerald-400' : 'bg-emerald-100 text-emerald-700'}`}>
                    {badge.pointsRequired} pts
                </span>
            )}
        </motion.div>
    );
}
