import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, ArrowLeft, Recycle, Leaf, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Result() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { dark } = useTheme();
    const result = state?.result;

    if (!result) {
        navigate('/scan');
        return null;
    }

    const { item, confidence, pointsEarned, labels, city } = result;

    return (
        <div className={`min-h-screen pt-20 pb-12 px-4 ${dark ? 'bg-[#0a0f0a]' : 'bg-gradient-to-br from-emerald-50 to-white'}`}>
            <div className="max-w-2xl mx-auto">
                <motion.button
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => navigate('/scan')}
                    className={`flex items-center gap-2 text-sm font-medium mb-6 ${dark ? 'text-gray-400 hover:text-emerald-400' : 'text-gray-500 hover:text-emerald-600'}`}
                >
                    <ArrowLeft size={16} /> Back to Scan
                </motion.button>

                {/* Result Card */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-2xl p-6 border shadow-lg mb-4 ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'}`}
                >
                    {/* Status */}
                    <div className="flex items-center gap-3 mb-5">
                        {item?.recyclable ? (
                            <div className="bg-emerald-100 text-emerald-600 rounded-xl p-3">
                                <CheckCircle size={24} />
                            </div>
                        ) : (
                            <div className="bg-red-100 text-red-500 rounded-xl p-3">
                                <XCircle size={24} />
                            </div>
                        )}
                        <div>
                            <h1 className={`text-2xl font-extrabold ${dark ? 'text-white' : 'text-gray-900'}`}>
                                {item?.name || 'Unknown Item'}
                            </h1>
                            <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                                <span className={`badge-pill text-xs ${item?.recyclable ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'}`}>
                                    {item?.recyclable ? '♻️ Recyclable' : '🚫 Non-recyclable'}
                                </span>
                                <span className={`badge-pill text-xs ${dark ? 'bg-[#2a3a2a] text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                                    🎯 {Math.round((confidence || 0) * 100)}% confidence
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Category */}
                    {item?.category && (
                        <div className={`text-sm mb-4 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                            <span className="font-medium">Category:</span> {item.category}
                        </div>
                    )}

                    {/* Instructions */}
                    {item?.instructions && (
                        <div className={`rounded-xl p-4 mb-4 ${dark ? 'bg-[#0a0f0a]' : 'bg-emerald-50'}`}>
                            <div className="flex items-center gap-1.5 mb-2">
                                <Recycle size={14} className="text-emerald-500" />
                                <span className={`text-xs font-bold uppercase tracking-wide ${dark ? 'text-emerald-400' : 'text-emerald-700'}`}>
                                    How to Recycle
                                </span>
                            </div>
                            <p className={`text-sm leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                                {item.instructions}
                            </p>
                        </div>
                    )}

                    {/* City Rules */}
                    {city && (
                        <div className={`rounded-xl p-4 mb-4 border ${dark ? 'bg-[#111811] border-[#2a3a2a]' : 'bg-blue-50 border-blue-100'}`}>
                            <p className="text-xs font-bold uppercase tracking-wide text-blue-500 mb-1">
                                📍 {city.name} Rules
                            </p>
                            <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{city.rules}</p>
                        </div>
                    )}

                    {/* AI Labels */}
                    {labels?.length > 0 && (
                        <div className="mb-4">
                            <p className={`text-xs font-semibold mb-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                                🤖 AI Detected Labels:
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                                {labels.map((lbl, i) => (
                                    <span key={i} className={`badge-pill text-xs ${dark ? 'bg-[#2a3a2a] text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                                        {lbl}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>

                {/* Points Earned */}
                {pointsEarned > 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl p-5 text-white text-center shadow-xl shadow-emerald-500/30"
                    >
                        <Zap size={28} className="mx-auto mb-2" />
                        <p className="text-3xl font-extrabold">+{pointsEarned}</p>
                        <p className="text-emerald-100 text-sm mt-1">Points earned! Keep recycling to level up 🌿</p>
                    </motion.div>
                )}

                <div className="flex gap-3 mt-4">
                    <button onClick={() => navigate('/scan')} className="btn-primary flex-1 py-3 flex items-center justify-center gap-2">
                        <Recycle size={16} /> Scan Another
                    </button>
                    <button onClick={() => navigate('/dashboard')} className={`flex-1 py-3 rounded-xl border font-semibold text-sm transition-all
            ${dark ? 'border-[#2a3a2a] text-gray-300 hover:border-emerald-600' : 'border-emerald-200 text-gray-700 hover:border-emerald-400'}`}>
                        View Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
}
