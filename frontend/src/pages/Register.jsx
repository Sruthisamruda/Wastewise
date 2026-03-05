import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Eye, EyeOff, Loader } from 'lucide-react';
import { authApi } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

export default function Register() {
    const { dark } = useTheme();
    const { login } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', city: '' });
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.password) return toast.error('Fill in all required fields');
        if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
        setLoading(true);
        try {
            const res = await authApi.register(form);
            login(res.data.user, res.data.token);
            toast.success(`Welcome to WasteWise, ${res.data.user.name}! 🌱`);
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`min-h-screen flex items-center justify-center px-4 py-8 ${dark ? 'bg-[#0a0f0a]' : 'bg-gradient-to-br from-emerald-50 to-white'}`}>
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                className={`w-full max-w-md rounded-2xl p-8 border shadow-xl ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'}`}
            >
                <div className="flex justify-center mb-6">
                    <div className="flex items-center gap-2 font-bold text-xl">
                        <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 p-2 rounded-xl">
                            <Leaf size={22} className="text-white" />
                        </div>
                        <span className="gradient-text">WasteWise</span>
                    </div>
                </div>

                <h1 className={`text-2xl font-extrabold text-center mb-1 ${dark ? 'text-white' : 'text-gray-900'}`}>
                    Join WasteWise 🌱
                </h1>
                <p className={`text-sm text-center mb-7 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                    Start your recycling journey today
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className={`block text-sm font-medium mb-1.5 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>Name *</label>
                        <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" className="input-field" />
                    </div>
                    <div>
                        <label className={`block text-sm font-medium mb-1.5 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>Email *</label>
                        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className="input-field" />
                    </div>
                    <div>
                        <label className={`block text-sm font-medium mb-1.5 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>Password *</label>
                        <div className="relative">
                            <input
                                type={showPw ? 'text' : 'password'}
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                placeholder="Min 6 characters"
                                className="input-field pr-10"
                            />
                            <button type="button" onClick={() => setShowPw(!showPw)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-500 transition-colors">
                                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>
                    <div>
                        <label className={`block text-sm font-medium mb-1.5 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>City (optional)</label>
                        <input type="text" name="city" value={form.city} onChange={handleChange} placeholder="e.g. New York" className="input-field" />
                    </div>

                    <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2 mt-2">
                        {loading ? <Loader size={18} className="animate-spin" /> : '🌿 Create Account'}
                    </button>
                </form>

                <p className={`text-center text-sm mt-6 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                    Already have an account?{' '}
                    <Link to="/login" className="text-emerald-500 font-semibold hover:underline">Sign in</Link>
                </p>
            </motion.div>
        </div>
    );
}
