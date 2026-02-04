import React, { useState, useEffect } from 'react';
import { AppView, Order } from '../types';
import { supabase } from '../supabaseClient';
import { useAuth } from '../context/AuthContext';

interface OrderManagementProps {
  onNavigate: (view: AppView) => void;
}

interface ExtendedOrder extends Order {
  producer_name?: string;
}

const OrderManagement: React.FC<OrderManagementProps> = ({ onNavigate }) => {
  const { isAdmin, user } = useAuth();
  const [orders, setOrders] = useState<ExtendedOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);

      // For admin: get all orders
      // For producers: would need to filter by products in order_items
      let query = supabase
        .from('orders')
        .select(`
          id, 
          status, 
          total, 
          created_at,
          shipping_address,
          profiles (
            full_name,
            region
          ),
          user_id
        `)
        .order('created_at', { ascending: false });

      const { data, error } = await query;

      if (data) {
        const mapped: ExtendedOrder[] = data.map((o: any) => ({
          id: o.id.slice(0, 8).toUpperCase(),
          customer: o.profiles?.full_name || 'Cliente',
          region: o.profiles?.region || 'Sin región',
          date: new Date(o.created_at).toLocaleDateString(),
          status: o.status === 'pending' ? 'pending' : o.status,
          amount: o.total,
          items: ['Surtido de Productos']
        }));
        setOrders(mapped);
      }
      setLoading(false);
    };

    fetchOrders();
  }, [isAdmin]);

  return (
    <div className="max-w-7xl mx-auto px-10 py-10">
      <div className="flex flex-wrap justify-between items-end gap-6 mb-12">
        <div className="flex flex-col gap-2">
          <h1 className="text-5xl font-black tracking-tight">
            {isAdmin ? 'Todos los Pedidos' : 'Gestión de Pedidos'}
          </h1>
          <p className="text-zinc-500 text-lg">
            {isAdmin
              ? 'Visualiza todos los pedidos de la plataforma.'
              : 'Administra tus ventas y estados de envío.'}
          </p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">search</span>
            <input className="bg-zinc-100 dark:bg-zinc-800 border-none rounded-2xl py-3 pl-12 pr-6 focus:ring-2 focus:ring-primary w-64" placeholder="Buscar pedido..." />
          </div>
          <button className="px-8 py-3 bg-zinc-100 dark:bg-zinc-800 rounded-2xl font-black text-sm hover:bg-zinc-200 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">download</span>
            Exportar CSV
          </button>
        </div>
      </div>

      <div className="flex border-b border-zinc-100 dark:border-zinc-800 gap-10 mb-10 overflow-x-auto no-scrollbar">
        {['Pendientes', 'En Preparación', 'Enviados', 'Completados'].map((tab, i) => (
          <button key={i} className={`pb-4 px-2 text-sm font-black uppercase tracking-widest border-b-4 transition-all ${i === 0 ? 'border-primary text-zinc-900 dark:text-white' : 'border-transparent text-zinc-400 hover:text-zinc-600'}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-8">
        {loading ? (
          <div className="p-20 text-center text-zinc-500 font-bold">Cargando pedidos...</div>
        ) : orders.length === 0 ? (
          <div className="p-20 text-center text-zinc-500 font-bold">No se encontraron pedidos reales.</div>
        ) : (
          orders.map(order => (
            <div key={order.id} className="bg-white dark:bg-zinc-900 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-2xl transition-all overflow-hidden group">
              <div className="flex flex-col xl:flex-row">
                <div className="w-full xl:w-64 aspect-video xl:aspect-square relative overflow-hidden">
                  <span className="absolute inset-0 flex items-center justify-center bg-zinc-100 text-zinc-300">
                    <span className="material-symbols-outlined text-6xl">inventory_2</span>
                  </span>
                </div>
                <div className="flex-1 p-10 flex flex-col justify-between">
                  <div className="flex flex-wrap justify-between items-start gap-8">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-widest ${order.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                          {order.status === 'pending' ? 'Pendiente' : order.status}
                        </span>
                        <span className="text-zinc-400 text-xs font-bold uppercase tracking-tighter">Recibido: {order.date}</span>
                      </div>
                      <h2 className="text-3xl font-black tracking-tight">Pedido #{order.id}</h2>
                      <p className="text-zinc-500 font-bold">
                        Cliente: <span className="text-zinc-900 dark:text-white underline decoration-primary/30 decoration-2">{order.customer}</span> • Región: {order.region}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-zinc-400 text-[10px] font-black uppercase tracking-widest mb-1">Monto Total</p>
                      <p className="text-4xl font-black tracking-tighter">${order.amount.toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="mt-10 pt-8 border-t border-zinc-50 dark:border-zinc-800 flex flex-wrap items-end justify-between gap-8">
                    <div className="space-y-3">
                      <p className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Resumen de Productos</p>
                      <div className="flex flex-wrap gap-3">
                        {order.items.map((item, idx) => (
                          <span key={idx} className="bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white px-4 py-2 rounded-xl text-xs font-bold border border-zinc-100 dark:border-zinc-700">{item}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button
                        onClick={() => onNavigate(AppView.PRODUCER_ORDER_DETAIL)}
                        className="px-8 py-3 rounded-2xl text-sm font-black bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 transition-all"
                      >
                        Detalles
                      </button>
                      <button className="px-8 py-3 rounded-2xl text-sm font-black bg-primary text-zinc-900 shadow-xl shadow-primary/20 hover:scale-105 transition-all">
                        Aceptar Pedido
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OrderManagement;
