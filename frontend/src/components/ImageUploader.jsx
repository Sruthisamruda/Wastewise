import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, ImagePlus, X, Loader } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ImageUploader({ onUpload, loading }) {
    const { dark } = useTheme();
    const [preview, setPreview] = useState(null);
    const [file, setFile] = useState(null);

    const onDrop = useCallback((acceptedFiles) => {
        const f = acceptedFiles[0];
        if (!f) return;
        setFile(f);
        setPreview(URL.createObjectURL(f));
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'image/*': [] },
        maxSize: 5 * 1024 * 1024,
        multiple: false,
    });

    const clear = (e) => {
        e.stopPropagation();
        setFile(null);
        setPreview(null);
    };

    const handleSubmit = () => {
        if (file && onUpload) onUpload(file);
    };

    return (
        <div className="space-y-4">
            <div
                {...getRootProps()}
                className={`relative rounded-2xl border-2 border-dashed transition-all cursor-pointer overflow-hidden
          ${isDragActive
                        ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 scale-[1.01]'
                        : dark ? 'border-[#2a3a2a] hover:border-emerald-600 bg-[#1a221a]' : 'border-emerald-200 hover:border-emerald-400 bg-emerald-50/50'
                    }`}
                style={{ minHeight: 220 }}
            >
                <input {...getInputProps()} />
                <AnimatePresence>
                    {preview ? (
                        <motion.div
                            key="preview"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="relative"
                        >
                            <img src={preview} alt="Preview" className="w-full h-56 object-cover rounded-xl" />
                            <button
                                onClick={clear}
                                className="absolute top-3 right-3 bg-red-500 text-white rounded-full p-1.5 shadow-lg hover:bg-red-600 transition-all"
                            >
                                <X size={14} />
                            </button>
                            <div className={`absolute bottom-0 left-0 right-0 px-4 py-2 text-xs font-medium ${dark ? 'bg-[#0a0f0a]/80 text-gray-300' : 'bg-white/80 text-gray-600'} backdrop-blur`}>
                                📎 {file?.name} · {(file?.size / 1024).toFixed(0)} KB
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="placeholder"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center h-56 gap-3 px-6 text-center"
                        >
                            <div className={`p-4 rounded-2xl ${dark ? 'bg-[#2a3a2a]' : 'bg-emerald-100'}`}>
                                <ImagePlus size={32} className="text-emerald-500" />
                            </div>
                            <div>
                                <p className={`font-semibold ${dark ? 'text-gray-200' : 'text-gray-700'}`}>
                                    {isDragActive ? '📥 Drop it here!' : 'Drag & drop an image'}
                                </p>
                                <p className={`text-sm mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                                    or click to browse · PNG, JPG, WEBP · max 5MB
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {file && (
                <motion.button
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={handleSubmit}
                    disabled={loading}
                    className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {loading ? (
                        <>
                            <Loader size={18} className="animate-spin" />
                            Analyzing with AI...
                        </>
                    ) : (
                        <>
                            <Upload size={18} />
                            Analyze Recycling
                        </>
                    )}
                </motion.button>
            )}
        </div>
    );
}
