import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { useTheme } from '../context/ThemeContext';

const CustomTooltip = ({ active, payload, label, dark }) => {
    if (active && payload && payload.length) {
        return (
            <div className={`rounded-xl px-4 py-2.5 shadow-xl border text-sm ${dark ? 'bg-[#1a221a] border-[#2a3a2a] text-gray-200' : 'bg-white border-emerald-100 text-gray-700'}`}>
                <p className="font-semibold mb-1">{label}</p>
                {payload.map((p, i) => (
                    <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>
                ))}
            </div>
        );
    }
    return null;
};

export function ImpactAreaChart({ data }) {
    const { dark } = useTheme();
    return (
        <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                    <linearGradient id="co2Grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={dark ? '#2a3a2a' : '#ecfdf5'} />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: dark ? '#6b7280' : '#9ca3af' }} />
                <YAxis tick={{ fontSize: 11, fill: dark ? '#6b7280' : '#9ca3af' }} />
                <Tooltip content={<CustomTooltip dark={dark} />} />
                <Area type="monotone" dataKey="co2Saved" name="CO₂ Saved (g)" stroke="#10b981" strokeWidth={2} fill="url(#co2Grad)" />
            </AreaChart>
        </ResponsiveContainer>
    );
}

export function ScansBarChart({ data }) {
    const { dark } = useTheme();
    return (
        <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={dark ? '#2a3a2a' : '#ecfdf5'} />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: dark ? '#6b7280' : '#9ca3af' }} />
                <YAxis tick={{ fontSize: 11, fill: dark ? '#6b7280' : '#9ca3af' }} />
                <Tooltip content={<CustomTooltip dark={dark} />} />
                <Bar dataKey="scans" name="Scans" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    );
}
