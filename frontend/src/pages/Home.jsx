import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Recycle, Leaf, Trophy, Shield, ArrowRight, Scan, BarChart2, MapPin } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const features = [
    { icon: Scan, title: 'AI Scan', desc: 'Upload any item and our AI identifies how to recycle it instantly.', color: 'emerald' },
    { icon: Trophy, title: 'Earn Rewards', desc: 'Collect points and badges for every item you recycle correctly.', color: 'yellow' },
    { icon: BarChart2, title: 'Track Impact', desc: 'See your CO₂ savings, trees equivalent, and recycling streak.', color: 'blue' },
    { icon: MapPin, title: 'City Rules', desc: 'Get rules specific to your city\'s recycling program.', color: 'purple' },
];

const stats = [
    { value: '50K+', label: 'Items Scanned' },
    { value: '12K+', label: 'Users' },
    { value: '98%', label: 'Accuracy' },
    { value: '2.4T', label: 'CO₂ Saved (g)' },
];

export default function Home() {
    const { dark } = useTheme();

    return (
        <div className="min-h-screen pt-16">
            {/* Hero */}
            <section className={`relative overflow-hidden ${dark ? 'bg-[#0a0f0a]' : 'bg-gradient-to-br from-emerald-50 via-white to-green-50'}`}>
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl" />
                    <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-green-400/10 rounded-full blur-3xl" />
                </div>

                <div className="max-w-5xl mx-auto px-4 py-24 text-center relative z-10">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium mb-8
              bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-900/30 dark:border-emerald-700 dark:text-emerald-400">
                            <Leaf size={14} /> AI-Powered Recycling Assistant
                        </div>

                        <h1 className={`text-5xl md:text-7xl font-extrabold mb-6 leading-tight ${dark ? 'text-white' : 'text-gray-900'}`}>
                            Recycle Smarter<br />
                            <span className="gradient-text">with AI</span>
                        </h1>

                        <p className={`text-lg md:text-xl max-w-2xl mx-auto mb-10 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                            Scan any item, get instant recycling instructions, earn points, and track your environmental impact — all in one place.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/scan">
                                <motion.button
                                    whileHover={{ scale: 1.04 }}
                                    whileTap={{ scale: 0.97 }}
                                    className="btn-primary flex items-center gap-2 text-base px-8 py-3.5"
                                >
                                    <Scan size={18} /> Start Scanning
                                    <ArrowRight size={16} />
                                </motion.button>
                            </Link>
                            <Link to="/leaderboard">
                                <motion.button
                                    whileHover={{ scale: 1.04 }}
                                    whileTap={{ scale: 0.97 }}
                                    className={`flex items-center gap-2 text-base px-8 py-3.5 rounded-xl font-semibold border transition-all
                    ${dark ? 'border-[#2a3a2a] text-gray-300 hover:border-emerald-600 hover:text-emerald-400' : 'border-emerald-200 text-gray-700 hover:border-emerald-400 hover:text-emerald-700'}`}
                                >
                                    <Trophy size={18} /> View Leaderboard
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats */}
            <section className={`py-12 border-y ${dark ? 'bg-[#111811] border-[#2a3a2a]' : 'bg-white border-emerald-100'}`}>
                <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="text-center"
                        >
                            <p className="text-3xl font-extrabold gradient-text">{s.value}</p>
                            <p className={`text-sm mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{s.label}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Features */}
            <section className={`py-20 ${dark ? 'bg-[#0a0f0a]' : 'bg-gradient-to-b from-white to-emerald-50'}`}>
                <div className="max-w-5xl mx-auto px-4">
                    <div className="text-center mb-14">
                        <h2 className={`text-3xl md:text-4xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>
                            Everything you need to <span className="gradient-text">go green</span>
                        </h2>
                        <p className={`mt-3 text-base ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                            Powered by Google Vision AI and real city recycling data
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map(({ icon: Icon, title, desc, color }, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className={`card-hover rounded-2xl p-6 border ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'} shadow-sm`}
                            >
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-${color}-100`}>
                                    <Icon size={22} className={`text-${color}-600`} />
                                </div>
                                <h3 className={`font-bold text-base mb-2 ${dark ? 'text-white' : 'text-gray-900'}`}>{title}</h3>
                                <p className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="bg-gradient-to-r from-emerald-500 to-green-600 rounded-3xl p-10 text-center text-white shadow-2xl shadow-emerald-500/30">
                        <h2 className="text-3xl font-extrabold mb-3">Ready to make a difference?</h2>
                        <p className="text-emerald-100 mb-8">Join thousands of eco-warriors making recycling smarter and more fun.</p>
                        <Link to="/register">
                            <motion.button
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.97 }}
                                className="bg-white text-emerald-700 font-bold px-8 py-3.5 rounded-xl text-base shadow-lg hover:shadow-xl transition-all"
                            >
                                Create Free Account
                            </motion.button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className={`py-8 text-center text-sm border-t ${dark ? 'bg-[#0a0f0a] border-[#2a3a2a] text-gray-500' : 'bg-white border-emerald-100 text-gray-400'}`}>
                © 2025 WasteWise · Built with 💚 for the planet
            </footer>
        </div>
    );
}
