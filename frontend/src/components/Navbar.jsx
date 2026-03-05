import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Leaf, Sun, Moon, Menu, X, Recycle, Trophy, LayoutDashboard, Search, MapPin, LogOut, User, ShieldCheck } from 'lucide-react';

const navLinks = [
    { to: '/scan', label: 'Scan', icon: Recycle },
    { to: '/search', label: 'Search', icon: Search },
    { to: '/cities', label: 'Cities', icon: MapPin },
    { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

export default function Navbar() {
    const { user, logout } = useAuth();
    const { dark, toggle } = useTheme();
    const location = useLocation();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 border-b transition-all ${dark ? 'bg-[#0a0f0a]/90 border-[#2a3a2a] backdrop-blur-xl' : 'bg-white/90 border-emerald-100 backdrop-blur-xl'} shadow-sm`}>
            <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 font-bold text-xl">
                    <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 p-1.5 rounded-lg">
                        <Leaf size={20} className="text-white" />
                    </div>
                    <span className="gradient-text">WasteWise</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map(({ to, label, icon: Icon }) => (
                        <Link
                            key={to}
                            to={to}
                            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${isActive(to)
                                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                                    : dark ? 'text-gray-300 hover:bg-[#1a221a] hover:text-emerald-400' : 'text-gray-600 hover:bg-emerald-50 hover:text-emerald-700'
                                }`}
                        >
                            <Icon size={15} />
                            {label}
                        </Link>
                    ))}
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-2">
                    <button onClick={toggle} className={`p-2 rounded-lg transition-all ${dark ? 'hover:bg-[#1a221a] text-gray-300' : 'hover:bg-emerald-50 text-gray-600'}`}>
                        {dark ? <Sun size={18} /> : <Moon size={18} />}
                    </button>

                    {user ? (
                        <div className="hidden md:flex items-center gap-2">
                            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium ${dark ? 'bg-[#1a221a] text-emerald-400' : 'bg-emerald-50 text-emerald-700'}`}>
                                <div className="w-6 h-6 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                    {user.name?.[0]?.toUpperCase()}
                                </div>
                                <span>{user.name}</span>
                                <span className="badge-pill bg-emerald-100 text-emerald-700 text-xs">⚡ {user.points || 0}</span>
                            </div>
                            {user.role === 'admin' && (
                                <Link to="/admin" className={`p-2 rounded-lg transition-all ${dark ? 'hover:bg-[#1a221a] text-yellow-400' : 'hover:bg-yellow-50 text-yellow-600'}`}>
                                    <ShieldCheck size={18} />
                                </Link>
                            )}
                            <button onClick={handleLogout} className={`p-2 rounded-lg transition-all ${dark ? 'hover:bg-red-900/30 text-red-400' : 'hover:bg-red-50 text-red-500'}`}>
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <div className="hidden md:flex gap-2">
                            <Link to="/login" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${dark ? 'text-gray-300 hover:text-emerald-400' : 'text-gray-600 hover:text-emerald-600'}`}>
                                Login
                            </Link>
                            <Link to="/register" className="btn-primary text-sm py-2 px-4">
                                Get Started
                            </Link>
                        </div>
                    )}

                    {/* Mobile menu toggle */}
                    <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-lg">
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className={`md:hidden px-4 pb-4 border-t ${dark ? 'bg-[#0a0f0a] border-[#2a3a2a]' : 'bg-white border-emerald-100'}`}>
                    {navLinks.map(({ to, label, icon: Icon }) => (
                        <Link
                            key={to}
                            to={to}
                            onClick={() => setMenuOpen(false)}
                            className={`flex items-center gap-2 py-3 text-sm font-medium border-b transition-all ${dark ? 'border-[#2a3a2a] text-gray-300' : 'border-emerald-50 text-gray-700'
                                }`}
                        >
                            <Icon size={16} className="text-emerald-500" />
                            {label}
                        </Link>
                    ))}
                    {user ? (
                        <button onClick={handleLogout} className="flex items-center gap-2 py-3 text-sm text-red-500 font-medium w-full">
                            <LogOut size={16} /> Logout
                        </button>
                    ) : (
                        <div className="flex gap-2 pt-3">
                            <Link to="/login" onClick={() => setMenuOpen(false)} className="flex-1 text-center py-2 rounded-lg border border-emerald-300 text-emerald-700 text-sm font-medium">Login</Link>
                            <Link to="/register" onClick={() => setMenuOpen(false)} className="flex-1 text-center btn-primary text-sm py-2">Register</Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
}
