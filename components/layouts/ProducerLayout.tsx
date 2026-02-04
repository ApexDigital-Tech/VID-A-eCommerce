import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProducerLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { signOut } = useAuth();

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* Permanent Sidebar for Producers */}
            <aside className="w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 p-6 flex flex-col gap-8 flex-shrink-0">
                <div className="flex items-center gap-3">
                    <div className="size-10 bg-primary rounded-full flex items-center justify-center text-white shadow-lg shadow-primary/30">
                        <span className="material-symbols-outlined filled">agriculture</span>
                    </div>
                    <div>
                        <h1 className="text-xl font-black leading-none tracking-tight">VID-A</h1>
                        <p className="text-[10px] uppercase font-bold text-primary tracking-widest mt-1">Modo Productor</p>
                    </div>
                </div>

                <nav className="flex flex-col gap-2">
                    <button
                        onClick={() => navigate('/productor/dashboard')}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all font-bold ${isActive('/productor/dashboard')
                            ? 'bg-primary/10 text-primary'
                            : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                            }`}
                    >
                        <span className={`material-symbols-outlined ${isActive('/productor/dashboard') ? 'filled' : ''}`}>dashboard</span>
                        <span className="text-sm">Resumen</span>
                    </button>

                    <button
                        onClick={() => navigate('/productor/inventario')}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all font-bold ${isActive('/productor/inventario')
                            ? 'bg-primary/10 text-primary'
                            : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                            }`}
                    >
                        <span className={`material-symbols-outlined ${isActive('/productor/inventario') ? 'filled' : ''}`}>inventory_2</span>
                        <span className="text-sm">Mis Productos</span>
                    </button>

                    <button
                        onClick={() => navigate('/productor/pedidos')}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all font-bold ${isActive('/productor/pedidos')
                            ? 'bg-primary/10 text-primary'
                            : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                            }`}
                    >
                        <span className={`material-symbols-outlined ${isActive('/productor/pedidos') ? 'filled' : ''}`}>shopping_basket</span>
                        <span className="text-sm">Pedidos</span>
                    </button>

                    <button
                        onClick={() => navigate('/productor/analisis')}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all font-bold ${isActive('/productor/analisis')
                            ? 'bg-primary/10 text-primary'
                            : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                            }`}
                    >
                        <span className={`material-symbols-outlined ${isActive('/productor/analisis') ? 'filled' : ''}`}>analytics</span>
                        <span className="text-sm">Estadísticas</span>
                    </button>

                    <button
                        onClick={() => navigate('/productor/perfil')}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all font-bold ${isActive('/productor/perfil')
                            ? 'bg-primary/10 text-primary'
                            : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                            }`}
                    >
                        <span className={`material-symbols-outlined ${isActive('/productor/perfil') ? 'filled' : ''}`}>settings</span>
                        <span className="text-sm">Configuración</span>
                    </button>
                </nav>

                <div className="mt-auto flex flex-col gap-4">
                    {/* Quick Action */}
                    <button
                        onClick={() => navigate('/productor/inventario')} // Could trigger a modal directly if we had global modal
                        className="flex items-center justify-center gap-2 p-4 bg-primary text-zinc-900 font-bold rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                    >
                        <span className="material-symbols-outlined">add_circle</span>
                        Nuevo Producto
                    </button>

                    {/* User Profile Mini */}
                    <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                        <button
                            onClick={() => {
                                signOut();
                                navigate('/');
                            }}
                            className="text-xs font-bold text-red-400 hover:text-red-500 flex items-center gap-1"
                        >
                            <span className="material-symbols-outlined text-sm">logout</span>
                            Salir
                        </button>
                        <button
                            onClick={() => navigate('/')}
                            className="text-xs font-bold text-zinc-400 hover:text-primary flex items-center gap-1"
                        >
                            Modo Comprador
                            <span className="material-symbols-outlined text-sm">open_in_new</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto no-scrollbar relative">
                {children}
            </main>
        </div>
    );
};

export default ProducerLayout;
