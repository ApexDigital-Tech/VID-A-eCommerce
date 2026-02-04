import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../supabaseClient';

interface DashboardStats {
    totalUsers: number;
    totalProducers: number;
    totalBuyers: number;
    totalProducts: number;
    totalOrders: number;
    totalRevenue: number;
    pendingOrders: number;
    activeProducts: number;
}

interface RecentOrder {
    id: string;
    customer: string;
    total: number;
    status: string;
    created_at: string;
}

interface RecentUser {
    id: string;
    full_name: string;
    email: string;
    role: string;
    created_at: string;
}

const AdminDashboard: React.FC = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState<DashboardStats>({
        totalUsers: 0,
        totalProducers: 0,
        totalBuyers: 0,
        totalProducts: 0,
        totalOrders: 0,
        totalRevenue: 0,
        pendingOrders: 0,
        activeProducts: 0
    });
    const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
    const [recentUsers, setRecentUsers] = useState<RecentUser[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            setLoading(true);

            try {
                // Fetch all profiles for user stats
                const { data: profiles } = await supabase
                    .from('profiles')
                    .select('id, full_name, role, created_at');

                if (profiles) {
                    const totalUsers = profiles.length;
                    const totalProducers = profiles.filter(p => p.role === 'producer').length;
                    const totalBuyers = profiles.filter(p => p.role === 'buyer' || !p.role).length;

                    setStats(prev => ({ ...prev, totalUsers, totalProducers, totalBuyers }));

                    // Recent users
                    const recent = profiles
                        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                        .slice(0, 5)
                        .map(p => ({
                            id: p.id,
                            full_name: p.full_name || 'Sin nombre',
                            email: '', // We don't have email in profiles, just placeholder
                            role: p.role || 'buyer',
                            created_at: p.created_at
                        }));
                    setRecentUsers(recent);
                }

                // Fetch products
                const { data: products } = await supabase
                    .from('products')
                    .select('id, stock');

                if (products) {
                    const totalProducts = products.length;
                    const activeProducts = products.filter(p => (p.stock || 0) > 0).length;
                    setStats(prev => ({ ...prev, totalProducts, activeProducts }));
                }

                // Fetch orders
                const { data: orders } = await supabase
                    .from('orders')
                    .select(`
            id,
            status,
            total,
            created_at,
            user_id,
            profiles (
              full_name
            )
          `)
                    .order('created_at', { ascending: false });

                if (orders) {
                    const totalOrders = orders.length;
                    const pendingOrders = orders.filter(o => o.status === 'pending').length;
                    const totalRevenue = orders.reduce((acc, o) => acc + (o.total || 0), 0);

                    setStats(prev => ({ ...prev, totalOrders, pendingOrders, totalRevenue }));

                    // Recent orders
                    const recentOrd = orders.slice(0, 5).map(o => ({
                        id: o.id.slice(0, 8).toUpperCase(),
                        customer: (o.profiles as any)?.full_name || 'Cliente',
                        total: o.total || 0,
                        status: o.status,
                        created_at: o.created_at
                    }));
                    setRecentOrders(recentOrd);
                }

            } catch (error) {
                console.error('Error fetching admin dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`;

    const getStatusBadge = (status: string) => {
        const styles: Record<string, string> = {
            pending: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
            preparing: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
            shipped: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
            delivered: 'bg-green-500/20 text-green-400 border-green-500/30'
        };
        const labels: Record<string, string> = {
            pending: 'Pendiente',
            preparing: 'Preparando',
            shipped: 'Enviado',
            delivered: 'Entregado'
        };
        return (
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${styles[status] || styles.pending}`}>
                {labels[status] || status}
            </span>
        );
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

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-violet-500"></div>
            </div>
        );
    }

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-10">
                <h1 className="text-4xl font-black tracking-tight text-white mb-2">Dashboard Global</h1>
                <p className="text-slate-400 text-lg">Vista general de toda la plataforma VID-A</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {/* Total Revenue */}
                <div className="bg-gradient-to-br from-violet-600 to-purple-700 p-6 rounded-3xl shadow-xl shadow-violet-500/20">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-violet-200 text-xs font-bold uppercase tracking-wider">Ingresos Totales</span>
                        <div className="p-2 bg-white/20 rounded-xl">
                            <span className="material-symbols-outlined filled text-white">payments</span>
                        </div>
                    </div>
                    <p className="text-4xl font-black text-white tracking-tight">{formatCurrency(stats.totalRevenue)}</p>
                    <p className="text-violet-200 text-sm mt-2 font-medium">De {stats.totalOrders} pedidos</p>
                </div>

                {/* Total Orders */}
                <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-3xl">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Pedidos Totales</span>
                        <div className="p-2 bg-blue-500/20 rounded-xl">
                            <span className="material-symbols-outlined filled text-blue-400">shopping_bag</span>
                        </div>
                    </div>
                    <p className="text-4xl font-black text-white tracking-tight">{stats.totalOrders}</p>
                    <p className="text-amber-400 text-sm mt-2 font-medium">{stats.pendingOrders} pendientes</p>
                </div>

                {/* Total Users */}
                <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-3xl">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Usuarios Totales</span>
                        <div className="p-2 bg-green-500/20 rounded-xl">
                            <span className="material-symbols-outlined filled text-green-400">group</span>
                        </div>
                    </div>
                    <p className="text-4xl font-black text-white tracking-tight">{stats.totalUsers}</p>
                    <div className="flex gap-4 mt-2">
                        <span className="text-green-400 text-sm font-medium">{stats.totalProducers} productores</span>
                        <span className="text-slate-400 text-sm font-medium">{stats.totalBuyers} compradores</span>
                    </div>
                </div>

                {/* Total Products */}
                <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-3xl">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Productos</span>
                        <div className="p-2 bg-amber-500/20 rounded-xl">
                            <span className="material-symbols-outlined filled text-amber-400">inventory_2</span>
                        </div>
                    </div>
                    <p className="text-4xl font-black text-white tracking-tight">{stats.totalProducts}</p>
                    <p className="text-green-400 text-sm mt-2 font-medium">{stats.activeProducts} con stock</p>
                </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Orders */}
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-3xl overflow-hidden">
                    <div className="p-6 border-b border-slate-700/50 flex justify-between items-center">
                        <h2 className="text-xl font-black text-white">Pedidos Recientes</h2>
                        <button
                            onClick={() => navigate('/admin/pedidos')}
                            className="text-violet-400 text-sm font-bold hover:underline"
                        >
                            Ver todos →
                        </button>
                    </div>
                    <div className="divide-y divide-slate-700/50">
                        {recentOrders.length === 0 ? (
                            <div className="p-10 text-center text-slate-500">No hay pedidos registrados</div>
                        ) : (
                            recentOrders.map(order => (
                                <div key={order.id} className="p-4 hover:bg-slate-700/30 transition-colors">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="text-white font-bold">#{order.id}</p>
                                            <p className="text-slate-400 text-sm">{order.customer}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-white font-bold">{formatCurrency(order.total)}</p>
                                            {getStatusBadge(order.status)}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Recent Users */}
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-3xl overflow-hidden">
                    <div className="p-6 border-b border-slate-700/50 flex justify-between items-center">
                        <h2 className="text-xl font-black text-white">Usuarios Recientes</h2>
                        <button
                            onClick={() => navigate('/admin/usuarios')}
                            className="text-violet-400 text-sm font-bold hover:underline"
                        >
                            Ver todos →
                        </button>
                    </div>
                    <div className="divide-y divide-slate-700/50">
                        {recentUsers.length === 0 ? (
                            <div className="p-10 text-center text-slate-500">No hay usuarios registrados</div>
                        ) : (
                            recentUsers.map(user => (
                                <div key={user.id} className="p-4 hover:bg-slate-700/30 transition-colors">
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-3">
                                            <div className="size-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold text-sm">
                                                {user.full_name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="text-white font-bold">{user.full_name}</p>
                                                <p className="text-slate-400 text-xs">{new Date(user.created_at).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                        {getRoleBadge(user.role)}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                <button
                    onClick={() => navigate('/admin/usuarios')}
                    className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-3xl hover:border-violet-500/50 transition-all group text-left"
                >
                    <span className="material-symbols-outlined text-4xl text-violet-400 mb-4 group-hover:scale-110 transition-transform inline-block">person_add</span>
                    <h3 className="text-white font-bold text-lg mb-1">Gestionar Usuarios</h3>
                    <p className="text-slate-400 text-sm">Ver, editar y administrar todos los usuarios</p>
                </button>

                <button
                    onClick={() => navigate('/admin/productos')}
                    className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-3xl hover:border-violet-500/50 transition-all group text-left"
                >
                    <span className="material-symbols-outlined text-4xl text-green-400 mb-4 group-hover:scale-110 transition-transform inline-block">inventory</span>
                    <h3 className="text-white font-bold text-lg mb-1">Catálogo Global</h3>
                    <p className="text-slate-400 text-sm">Revisar todos los productos de la plataforma</p>
                </button>

                <button
                    onClick={() => navigate('/admin/configuracion')}
                    className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-3xl hover:border-violet-500/50 transition-all group text-left"
                >
                    <span className="material-symbols-outlined text-4xl text-amber-400 mb-4 group-hover:scale-110 transition-transform inline-block">settings</span>
                    <h3 className="text-white font-bold text-lg mb-1">Configuración</h3>
                    <p className="text-slate-400 text-sm">Ajustes generales de la plataforma</p>
                </button>
            </div>
        </div>
    );
};

export default AdminDashboard;
