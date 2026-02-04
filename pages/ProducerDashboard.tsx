
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Order } from '../types';
import { supabase } from '../supabaseClient';

const ProducerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState({
    totalSales: 0,
    activeOrders: 0,
    totalStock: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);

      // Fetch Orders
      const { data: ordersData, error: ordersError } = await supabase
        .from('orders')
        .select(`
          id, 
          status, 
          total, 
          created_at,
          profiles (
            full_name,
            region
          )
        `)
        .order('created_at', { ascending: false })
        .limit(5);

      if (ordersData) {
        const mappedOrders: Order[] = ordersData.map((o: any) => ({
          id: o.id.slice(0, 8).toUpperCase(),
          customer: o.profiles?.full_name || 'Cliente',
          region: o.profiles?.region || 'La Paz',
          date: new Date(o.created_at).toLocaleDateString(),
          status: o.status,
          amount: o.total || 0,
          items: ['Pedido de la tienda']
        }));
        setOrders(mappedOrders);

        const totalSales = ordersData.reduce((acc, o) => acc + (o.total || 0), 0);
        const activeOrders = ordersData.filter(o => o.status !== 'delivered').length;

        setStats(prev => ({ ...prev, totalSales, activeOrders }));
      }

      // Fetch Stock Info
      const { data: inventoryData } = await supabase
        .from('products')
        .select('stock');

      if (inventoryData) {
        const totalStock = inventoryData.reduce((acc, p) => acc + (p.stock || 0), 0);
        setStats(prev => ({ ...prev, totalStock }));
      }

      setLoading(false);
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="p-10">
      <div className="mb-10">
        <h1 className="text-4xl font-black tracking-tight">Panel de Control 👋</h1>
        <p className="text-zinc-500 mt-2 text-lg">Resumen en tiempo real de tu actividad comercial.</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-sm flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase text-zinc-400 tracking-wider">Ventas Totales</span>
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <span className="material-symbols-outlined filled text-xl">payments</span>
                </div>
              </div>
              <p className="text-4xl font-black tracking-tighter">${stats.totalSales.toFixed(2)}</p>
              <div className="flex items-center gap-2 text-green-500 text-xs font-bold">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                Actualizado hoy
              </div>
            </div>
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-sm flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase text-zinc-400 tracking-wider">Pedidos Activos</span>
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                  <span className="material-symbols-outlined filled text-xl">local_shipping</span>
                </div>
              </div>
              <p className="text-4xl font-black tracking-tighter">{stats.activeOrders}</p>
              <div className="flex items-center gap-2 text-primary text-xs font-bold">
                <span className="material-symbols-outlined text-sm">info</span>
                Pendientes por entregar
              </div>
            </div>
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-sm flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase text-zinc-400 tracking-wider">Stock Disponible</span>
                <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500">
                  <span className="material-symbols-outlined filled text-xl">inventory_2</span>
                </div>
              </div>
              <p className="text-4xl font-black tracking-tighter">{stats.totalStock}</p>
              <div className="flex items-center gap-2 text-zinc-400 text-xs font-bold">
                <span className="material-symbols-outlined text-sm">inventory</span>
                Unidades totales
              </div>
            </div>
          </div>

          {/* Recent Orders Table */}
          <div className="bg-white dark:bg-zinc-900 rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
              <h2 className="text-2xl font-black tracking-tight">Pedidos Recientes</h2>
              <button onClick={() => navigate('/productor/pedidos')} className="text-primary font-bold hover:underline underline-offset-4">Ver todos</button>
            </div>
            <div className="overflow-x-auto">
              {orders.length === 0 ? (
                <div className="p-20 text-center text-zinc-500 font-bold">No hay pedidos registrados.</div>
              ) : (
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-zinc-400 text-[10px] font-black uppercase tracking-widest">
                      <th className="px-8 py-4">Cliente</th>
                      <th className="px-8 py-4">Región</th>
                      <th className="px-8 py-4">Fecha</th>
                      <th className="px-8 py-4">Estado</th>
                      <th className="px-8 py-4 text-right">Monto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-50 dark:divide-zinc-800">
                    {orders.map(order => (
                      <tr key={order.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer group">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                              {order.customer.split(' ').map(n => n[0]).join('')}
                            </div>
                            <span className="font-bold group-hover:text-primary transition-colors">{order.customer}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-sm text-zinc-500">{order.region}</td>
                        <td className="px-8 py-6 text-sm text-zinc-500">{order.date}</td>
                        <td className="px-8 py-6">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-sm border ${order.status === 'delivered' ? 'bg-green-100 text-green-700 border-green-200' :
                            order.status === 'preparing' ? 'bg-amber-100 text-amber-700 border-amber-200' :
                              order.status === 'shipped' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                                'bg-zinc-100 text-zinc-600 border-zinc-200'
                            }`}>
                            {order.status === 'pending' ? 'Pendiente' : order.status === 'preparing' ? 'Preparando' : order.status === 'shipped' ? 'Enviado' : order.status === 'delivered' ? 'Entregado' : order.status}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-right font-black text-lg">${order.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProducerDashboard;

