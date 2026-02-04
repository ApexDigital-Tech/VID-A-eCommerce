import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { signOut, user } = useAuth();

    const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

    return (
        <div className="flex h-screen bg-slate-950">
            {/* Admin Sidebar - Dark Theme */}
            <aside className="w-72 bg-slate-900 border-r border-slate-800 p-6 flex flex-col gap-6 flex-shrink-0">
                <div className="flex items-center gap-3 pb-6 border-b border-slate-800">
                    <div className="size-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-violet-500/30">
                        <span className="material-symbols-outlined filled text-2xl">admin_panel_settings</span>
                    </div>
                    <div>
                        <h1 className="text-xl font-black leading-none tracking-tight text-white">VID-A</h1>
                        <p className="text-[10px] uppercase font-bold text-violet-400 tracking-widest mt-1">Panel Admin</p>
                    </div>
                </div>

                {/* User Info */}
                <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
                    <div className="flex items-center gap-3">
                        <div className="size-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                            {user?.email?.charAt(0).toUpperCase() || 'A'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-white font-bold text-sm truncate">{user?.email}</p>
                            <p className="text-violet-400 text-xs font-medium">Superusuario</p>
                        </div>
                    </div>
                </div>

                <nav className="flex flex-col gap-1 flex-1">
                    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest px-3 mb-2">Principal</p>

                    <button
                        onClick={() => navigate('/admin/dashboard')}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all font-bold text-left ${isActive('/admin/dashboard')
                                ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <span className={`material-symbols-outlined ${isActive('/admin/dashboard') ? 'filled' : ''}`}>dashboard</span>
                        <span className="text-sm">Dashboard Global</span>
                    </button>

                    <button
                        onClick={() => navigate('/admin/usuarios')}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all font-bold text-left ${isActive('/admin/usuarios')
                                ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <span className={`material-symbols-outlined ${isActive('/admin/usuarios') ? 'filled' : ''}`}>group</span>
                        <span className="text-sm">Usuarios</span>
                    </button>

                    <button
                        onClick={() => navigate('/admin/productores')}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all font-bold text-left ${isActive('/admin/productores')
                                ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <span className={`material-symbols-outlined ${isActive('/admin/productores') ? 'filled' : ''}`}>agriculture</span>
                        <span className="text-sm">Productores</span>
                    </button>

                    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest px-3 mb-2 mt-6">Operaciones</p>

                    <button
                        onClick={() => navigate('/admin/pedidos')}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all font-bold text-left ${isActive('/admin/pedidos')
                                ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <span className={`material-symbols-outlined ${isActive('/admin/pedidos') ? 'filled' : ''}`}>shopping_bag</span>
                        <span className="text-sm">Todos los Pedidos</span>
                    </button>

                    <button
                        onClick={() => navigate('/admin/productos')}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all font-bold text-left ${isActive('/admin/productos')
                                ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <span className={`material-symbols-outlined ${isActive('/admin/productos') ? 'filled' : ''}`}>inventory_2</span>
                        <span className="text-sm">Todos los Productos</span>
                    </button>

                    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest px-3 mb-2 mt-6">Sistema</p>

                    <button
                        onClick={() => navigate('/admin/configuracion')}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all font-bold text-left ${isActive('/admin/configuracion')
                                ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <span className={`material-symbols-outlined ${isActive('/admin/configuracion') ? 'filled' : ''}`}>settings</span>
                        <span className="text-sm">Configuración</span>
                    </button>
                </nav>

                <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
                    <button
                        onClick={() => navigate('/')}
                        className="text-sm font-bold text-slate-400 hover:text-white flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800 transition-all"
                    >
                        <span className="material-symbols-outlined text-lg">storefront</span>
                        Ver Tienda
                    </button>
                    <button
                        onClick={() => { signOut(); navigate('/'); }}
                        className="text-sm font-bold text-red-400 hover:text-red-300 flex items-center gap-2 p-2 rounded-lg hover:bg-red-500/10 transition-all"
                    >
                        <span className="material-symbols-outlined text-lg">logout</span>
                        Cerrar Sesión
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto bg-slate-950">
                {children}
            </main>
        </div>
    );
};

export default AdminLayout;
