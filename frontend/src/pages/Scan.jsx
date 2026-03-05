import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Recycle } from 'lucide-react';
import ImageUploader from '../components/ImageUploader';
import { scanApi } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

const tips = [
    '🧴 Clean containers before recycling',
    '📦 Flatten cardboard boxes',
    '🔋 Batteries go to special collection points',
    '🥤 Remove caps from bottles',
    '📱 Electronics need e-waste centers',
];

export default function Scan() {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { user } = useAuth();
    const { dark } = useTheme();

    const handleUpload = async (file) => {
        if (!user) {
            toast.error('Please login to scan items');
            navigate('/login');
            return;
        }
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('image', file);
            const res = await scanApi.scanImage(formData);
            navigate('/result', { state: { result: res.data } });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Scan failed. Try another image.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`min-h-screen pt-20 pb-12 px-4 ${dark ? 'bg-[#0a0f0a]' : 'bg-gradient-to-br from-emerald-50 to-white'}`}>
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-10"
                >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl mb-4 shadow-lg shadow-emerald-500/30">
                        <Recycle size={28} className="text-white" />
                    </div>
                    <h1 className={`text-3xl font-extrabold mb-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
                        Scan an Item
                    </h1>
                    <p className={`text-base ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                        Upload a photo and our AI will tell you how to recycle it
                    </p>
                </motion.div>

                {/* Uploader */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className={`rounded-2xl p-6 border shadow-sm mb-6 ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'}`}
                >
                    <ImageUploader onUpload={handleUpload} loading={loading} />
                </motion.div>

                {/* Tips */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.25 }}
                    className={`rounded-2xl p-5 border ${dark ? 'bg-[#111811] border-[#2a3a2a]' : 'bg-emerald-50 border-emerald-100'}`}
                >
                    <div className="flex items-center gap-2 mb-3">
                        <Leaf size={16} className="text-emerald-500" />
                        <span className={`text-sm font-semibold ${dark ? 'text-emerald-400' : 'text-emerald-700'}`}>
                            Recycling Tips
                        </span>
                    </div>
                    <ul className="space-y-1.5">
                        {tips.map((tip, i) => (
                            <li key={i} className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{tip}</li>
                        ))}
                    </ul>
                </motion.div>

                {!user && (
                    <p className={`text-center text-sm mt-4 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
                        🔒 <a href="/login" className="text-emerald-500 hover:underline font-medium">Login</a> to earn points for each scan
                    </p>
                )}
            </div>
        </div>
    );
}
