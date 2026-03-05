import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, Package, MapPin, Trash2, BarChart2, Plus } from 'lucide-react';
import { adminApi, itemApi, cityApi } from '../api/services';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

const tabs = ['Overview', 'Items', 'Cities', 'Users'];

export default function Admin() {
    const { dark } = useTheme();
    const [activeTab, setActiveTab] = useState('Overview');
    const [stats, setStats] = useState(null);
    const [items, setItems] = useState([]);
    const [cities, setCities] = useState([]);
    const [users, setUsers] = useState([]);
    const [newItem, setNewItem] = useState({ name: '', category: 'Plastic', recyclable: true, instructions: '', points: 10 });
    const [newCity, setNewCity] = useState({ name: '', country: '', rules: '' });

    useEffect(() => {
        adminApi.getStats().then(r => setStats(r.data)).catch(() => { });
        itemApi.getAll().then(r => setItems(r.data?.items || r.data || [])).catch(() => { });
        cityApi.getAll().then(r => setCities(r.data?.cities || r.data || [])).catch(() => { });
        adminApi.getUsers().then(r => setUsers(r.data?.users || r.data || [])).catch(() => { });
    }, []);

    const addItem = async () => {
        try {
            const res = await itemApi.create(newItem);
            setItems([res.data, ...items]);
            setNewItem({ name: '', category: 'Plastic', recyclable: true, instructions: '', points: 10 });
            toast.success('Item added!');
        } catch { toast.error('Failed to add item'); }
    };

    const deleteItem = async (id) => {
        try {
            await itemApi.delete(id);
            setItems(items.filter(i => i._id !== id));
            toast.success('Item deleted');
        } catch { toast.error('Delete failed'); }
    };

    const addCity = async () => {
        try {
            const res = await cityApi.create(newCity);
            setCities([res.data, ...cities]);
            setNewCity({ name: '', country: '', rules: '' });
            toast.success('City added!');
        } catch { toast.error('Failed to add city'); }
    };

    const deleteUser = async (id) => {
        try {
            await adminApi.deleteUser(id);
            setUsers(users.filter(u => u._id !== id));
            toast.success('User removed');
        } catch { toast.error('Delete failed'); }
    };

    const card = (label, value, icon, color) => (
        <div className={`rounded-2xl p-5 border ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'} shadow-sm`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 bg-${color}-100`}>
                {icon}
            </div>
            <p className={`text-2xl font-extrabold ${dark ? 'text-white' : 'text-gray-900'}`}>{value ?? '—'}</p>
            <p className={`text-xs mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{label}</p>
        </div>
    );

    return (
        <div className={`min-h-screen pt-20 pb-12 px-4 ${dark ? 'bg-[#0a0f0a]' : 'bg-gradient-to-br from-emerald-50 to-white'}`}>
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 mb-8">
                    <div className="bg-yellow-100 p-3 rounded-xl">
                        <ShieldCheck size={24} className="text-yellow-600" />
                    </div>
                    <div>
                        <h1 className={`text-2xl font-extrabold ${dark ? 'text-white' : 'text-gray-900'}`}>Admin Dashboard</h1>
                        <p className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Manage content and users</p>
                    </div>
                </motion.div>

                {/* Tabs */}
                <div className={`flex gap-1 p-1 rounded-xl mb-6 w-fit ${dark ? 'bg-[#1a221a]' : 'bg-emerald-100'}`}>
                    {tabs.map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? 'bg-emerald-500 text-white shadow-md' : dark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-800'}`}>
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Overview */}
                {activeTab === 'Overview' && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {card('Total Users', stats?.totalUsers, <Users size={20} className="text-blue-600" />, 'blue')}
                        {card('Total Items', stats?.totalItems, <Package size={20} className="text-emerald-600" />, 'emerald')}
                        {card('Total Cities', stats?.totalCities, <MapPin size={20} className="text-purple-600" />, 'purple')}
                        {card('Total Scans', stats?.totalScans, <BarChart2 size={20} className="text-orange-600" />, 'orange')}
                    </div>
                )}

                {/* Items */}
                {activeTab === 'Items' && (
                    <div className="space-y-4">
                        {/* Add Item Form */}
                        <div className={`rounded-2xl p-5 border ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'} shadow-sm`}>
                            <h3 className={`font-bold mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>Add New Item</h3>
                            <div className="grid sm:grid-cols-2 gap-3">
                                <input placeholder="Item name" value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} className="input-field" />
                                <select value={newItem.category} onChange={e => setNewItem({ ...newItem, category: e.target.value })} className="input-field">
                                    {['Plastic', 'Glass', 'Metal', 'Paper', 'Organic', 'Electronic', 'Hazardous'].map(c => <option key={c}>{c}</option>)}
                                </select>
                                <input placeholder="Instructions" value={newItem.instructions} onChange={e => setNewItem({ ...newItem, instructions: e.target.value })} className="input-field" />
                                <input type="number" placeholder="Points" value={newItem.points} onChange={e => setNewItem({ ...newItem, points: +e.target.value })} className="input-field" />
                            </div>
                            <div className="flex items-center gap-2 mt-3">
                                <input type="checkbox" id="recyclable" checked={newItem.recyclable} onChange={e => setNewItem({ ...newItem, recyclable: e.target.checked })} />
                                <label htmlFor="recyclable" className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>Recyclable</label>
                            </div>
                            <button onClick={addItem} className="btn-primary flex items-center gap-1.5 mt-3">
                                <Plus size={16} /> Add Item
                            </button>
                        </div>
                        {/* Items List */}
                        <div className="space-y-2">
                            {items.map(item => (
                                <div key={item._id} className={`flex items-center justify-between px-4 py-3 rounded-xl border ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'}`}>
                                    <div>
                                        <p className={`font-medium text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>{item.name}</p>
                                        <p className={`text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{item.category} · {item.recyclable ? '♻️' : '🚫'}</p>
                                    </div>
                                    <button onClick={() => deleteItem(item._id)} className="text-red-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 transition-all">
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Cities */}
                {activeTab === 'Cities' && (
                    <div className="space-y-4">
                        <div className={`rounded-2xl p-5 border ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'} shadow-sm`}>
                            <h3 className={`font-bold mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>Add New City</h3>
                            <div className="grid sm:grid-cols-2 gap-3">
                                <input placeholder="City name" value={newCity.name} onChange={e => setNewCity({ ...newCity, name: e.target.value })} className="input-field" />
                                <input placeholder="Country" value={newCity.country} onChange={e => setNewCity({ ...newCity, country: e.target.value })} className="input-field" />
                                <input placeholder="Recycling rules" value={newCity.rules} onChange={e => setNewCity({ ...newCity, rules: e.target.value })} className="input-field sm:col-span-2" />
                            </div>
                            <button onClick={addCity} className="btn-primary flex items-center gap-1.5 mt-3">
                                <Plus size={16} /> Add City
                            </button>
                        </div>
                        <div className="space-y-2">
                            {cities.map(city => (
                                <div key={city._id} className={`flex items-center justify-between px-4 py-3 rounded-xl border ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'}`}>
                                    <div>
                                        <p className={`font-medium text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>{city.name}</p>
                                        <p className={`text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{city.country}</p>
                                    </div>
                                    <button className="text-red-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 transition-all">
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Users */}
                {activeTab === 'Users' && (
                    <div className="space-y-2">
                        {users.map(u => (
                            <div key={u._id} className={`flex items-center justify-between px-4 py-3 rounded-xl border ${dark ? 'bg-[#1a221a] border-[#2a3a2a]' : 'bg-white border-emerald-100'}`}>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                        {u.name?.[0]?.toUpperCase()}
                                    </div>
                                    <div>
                                        <p className={`font-medium text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>{u.name}</p>
                                        <p className={`text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{u.email} · {u.points || 0} pts · {u.role}</p>
                                    </div>
                                </div>
                                <button onClick={() => deleteUser(u._id)} className="text-red-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 transition-all">
                                    <Trash2 size={15} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
