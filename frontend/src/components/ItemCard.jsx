import { motion } from 'framer-motion';
import { Recycle, Leaf, AlertTriangle, Info } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const categoryColors = {
    plastic: 'bg-blue-100 text-blue-700',
    glass: 'bg-cyan-100 text-cyan-700',
    metal: 'bg-gray-100 text-gray-700',
    paper: 'bg-yellow-100 text-yellow-700',
    organic: 'bg-green-100 text-green-700',
    hazardous: 'bg-red-100 text-red-700',
    electronic: 'bg-purple-100 text-purple-700',
    default: 'bg-emerald-100 text-emerald-700',
};

export default function ItemCard({ item, compact = false }) {
    const { dark } = useTheme();
    const catColor = categoryColors[item?.category?.toLowerCase()] || categoryColors.default;

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className={`card-hover rounded-2xl p-5 border transition-all ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'} shadow-sm`}
        >
            <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                        <h3 className={`font-bold text-base truncate ${dark ? 'text-white' : 'text-gray-900'}`}>
                            {item?.name}
                        </h3>
                        <span className={`badge-pill text-xs ${catColor}`}>
                            {item?.category}
                        </span>
                        <span className={`badge-pill text-xs ${item?.recyclable ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'}`}>
                            {item?.recyclable ? '♻️ Recyclable' : '🚫 Non-recyclable'}
                        </span>
                    </div>
                    {!compact && item?.description && (
                        <p className={`text-sm mb-3 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{item.description}</p>
                    )}
                </div>
                <div className={`p-2.5 rounded-xl flex-shrink-0 ${dark ? 'bg-[#2a3a2a]' : 'bg-emerald-50'}`}>
                    <Recycle size={20} className="text-emerald-500" />
                </div>
            </div>

            {!compact && item?.instructions && (
                <div className={`rounded-xl p-3 mt-1 ${dark ? 'bg-[#0a0f0a]' : 'bg-emerald-50'}`}>
                    <div className="flex items-center gap-1.5 mb-2">
                        <Info size={13} className="text-emerald-500" />
                        <span className={`text-xs font-semibold ${dark ? 'text-emerald-400' : 'text-emerald-700'}`}>Instructions</span>
                    </div>
                    <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{item.instructions}</p>
                </div>
            )}

            {item?.points && (
                <div className="flex items-center gap-1.5 mt-3">
                    <span className="text-xs">⚡</span>
                    <span className={`text-xs font-semibold ${dark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                        +{item.points} points when recycled
                    </span>
                </div>
            )}
        </motion.div>
    );
}
