import React, { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';

interface User {
    id: string;
    full_name: string;
    role: string;
    region: string;
    created_at: string;
    avatar_url: string | null;
}

const AdminUsersPage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('all');

    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .order('created_at', { ascending: false });

            if (data) {
                setUsers(data);
            }
            setLoading(false);
        };

        fetchUsers();
    }, []);

    const filteredUsers = users.filter(user => {
        const matchesSearch = user.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = filterRole === 'all' || user.role === filterRole;
        return matchesSearch && matchesRole;
    });

    const handleRoleChange = async (userId: string, newRole: string) => {
        const { error } = await supabase
            .from('profiles')
            .update({ role: newRole })
            .eq('id', userId);

        if (!error) {
            setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
        }
    };

    const getRoleBadge = (role: string) => {
        const styles: Record<string, string> = {
            admin: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
            producer: 'bg-green-500/20 text-green-400 border-green-500/30',
            buyer: 'bg-slate-500/20 text-slate-400 border-slate-500/30'
        };
        const labels: Record<string, string> = {
            admin: 'Admin',
            producer: 'Productor',
            buyer: 'Comprador'
        };
        return (
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${styles[role] || styles.buyer}`}>
                {labels[role] || 'Comprador'}
            </span>
        );
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-10">
                <h1 className="text-4xl font-black tracking-tight text-white mb-2">Gestión de Usuarios</h1>
                <p className="text-slate-400 text-lg">Administra todos los usuarios de la plataforma</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-2xl">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-1">Total Usuarios</p>
                    <p className="text-2xl font-black text-white">{users.length}</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-2xl">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-1">Admins</p>
                    <p className="text-2xl font-black text-violet-400">{users.filter(u => u.role === 'admin').length}</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-2xl">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-1">Productores</p>
                    <p className="text-2xl font-black text-green-400">{users.filter(u => u.role === 'producer').length}</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-2xl">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-1">Compradores</p>
                    <p className="text-2xl font-black text-slate-300">{users.filter(u => u.role === 'buyer' || !u.role).length}</p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 mb-8">
                <div className="relative flex-1 max-w-md">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Buscar por nombre o ID..."
                        className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder:text-slate-500 focus:border-violet-500/50 transition-colors"
                    />
                </div>
                <select
                    value={filterRole}
                    onChange={(e) => setFilterRole(e.target.value)}
                    className="bg-slate-800/50 border border-slate-700/50 px-4 py-3 rounded-xl text-white cursor-pointer focus:border-violet-500/50 transition-colors"
                >
                    <option value="all">Todos los Roles</option>
                    <option value="admin">Admins</option>
                    <option value="producer">Productores</option>
                    <option value="buyer">Compradores</option>
                </select>
            </div>

            {/* Users Table */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-3xl overflow-hidden">
                {loading ? (
                    <div className="p-20 text-center">
                        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-violet-500 mx-auto"></div>
                    </div>
                ) : (
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-700/50">
                                <th className="text-left text-slate-400 text-[10px] font-bold uppercase tracking-wider px-6 py-4">Usuario</th>
                                <th className="text-left text-slate-400 text-[10px] font-bold uppercase tracking-wider px-6 py-4">Región</th>
                                <th className="text-left text-slate-400 text-[10px] font-bold uppercase tracking-wider px-6 py-4">Rol Actual</th>
                                <th className="text-left text-slate-400 text-[10px] font-bold uppercase tracking-wider px-6 py-4">Registrado</th>
                                <th className="text-left text-slate-400 text-[10px] font-bold uppercase tracking-wider px-6 py-4">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700/30">
                            {filteredUsers.map(user => (
                                <tr key={user.id} className="hover:bg-slate-700/20 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="size-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                                                {user.full_name?.charAt(0).toUpperCase() || '?'}
                                            </div>
                                            <div>
                                                <p className="text-white font-bold">{user.full_name || 'Sin nombre'}</p>
                                                <p className="text-slate-500 text-xs font-mono">{user.id.slice(0, 8)}...</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-300">{user.region || 'No especificada'}</td>
                                    <td className="px-6 py-4">{getRoleBadge(user.role)}</td>
                                    <td className="px-6 py-4 text-slate-400 text-sm">{new Date(user.created_at).toLocaleDateString()}</td>
                                    <td className="px-6 py-4">
                                        <select
                                            value={user.role || 'buyer'}
                                            onChange={(e) => handleRoleChange(user.id, e.target.value)}
                                            className="bg-slate-700/50 border border-slate-600 text-white text-sm px-3 py-2 rounded-lg cursor-pointer hover:border-violet-500/50 transition-colors"
                                        >
                                            <option value="buyer">Comprador</option>
                                            <option value="producer">Productor</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
                {!loading && filteredUsers.length === 0 && (
                    <div className="p-10 text-center text-slate-500">No se encontraron usuarios</div>
                )}
            </div>
        </div>
    );
};

export default AdminUsersPage;
