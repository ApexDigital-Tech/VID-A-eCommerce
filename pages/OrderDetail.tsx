
import React from 'react';
import { AppView } from '../types';

interface OrderDetailProps {
  onNavigate: (view: AppView) => void;
}

const OrderDetail: React.FC<OrderDetailProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-10 py-10">
      <div className="flex flex-wrap gap-2 mb-8">
        <button onClick={() => onNavigate(AppView.PRODUCER_DASHBOARD)} className="text-primary text-sm font-bold hover:underline">Dashboard</button>
        <span className="text-zinc-400 text-sm">/</span>
        <button onClick={() => onNavigate(AppView.PRODUCER_ORDERS)} className="text-primary text-sm font-bold hover:underline">Pedidos</button>
        <span className="text-zinc-400 text-sm">/</span>
        <span className="text-zinc-900 dark:text-white text-sm font-bold">Pedido #VID-88291</span>
      </div>

      <div className="flex flex-wrap justify-between items-start gap-8 mb-12">
        <div className="space-y-2">
          <h1 className="text-5xl font-black tracking-tight">Pedido #VID-88291</h1>
          <p className="text-zinc-500 text-lg">Realizado el 24 de Octubre, 2023 a las 10:30 AM • 4 items</p>
        </div>
        <button className="flex items-center gap-3 px-8 py-4 bg-white dark:bg-zinc-800 border-2 border-zinc-100 dark:border-zinc-700 rounded-[24px] font-black text-sm hover:shadow-xl transition-all">
          <span className="material-symbols-outlined text-lg">print</span>
          Imprimir Recibo de Entrega
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 flex flex-col gap-10">
          <div className="bg-white dark:bg-zinc-900 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-sm overflow-hidden">
            <div className="p-10 border-b border-zinc-50 dark:border-zinc-800 flex items-center gap-4">
              <span className="material-symbols-outlined text-primary text-3xl filled">person</span>
              <h3 className="text-2xl font-black tracking-tight">Detalles del Cliente</h3>
            </div>
            <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <span className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Dirección de Envío</span>
                <div className="space-y-1">
                  <p className="text-xl font-black">Maria Garcia</p>
                  <p className="text-zinc-500 leading-relaxed">Calle 15 #45-20, Apartamento 402<br/>Bogotá, Colombia</p>
                </div>
                <div className="pt-4 flex items-center gap-3 text-primary">
                  <span className="material-symbols-outlined filled">call</span>
                  <span className="text-lg font-black tracking-tighter">+57 310 456 7890</span>
                </div>
              </div>
              <div className="bg-primary/5 rounded-[32px] p-8 border border-primary/20 relative overflow-hidden group">
                 <span className="material-symbols-outlined absolute -bottom-4 -right-4 !text-8xl text-primary/10 transition-transform group-hover:scale-110">eco</span>
                 <span className="text-[10px] font-black uppercase text-primary tracking-widest block mb-4">Nota del Comprador</span>
                 <p className="text-zinc-600 dark:text-zinc-300 italic leading-relaxed text-sm">
                    "Por favor asegúrese de que los aguacates estén un poco firmes para que duren hasta el fin de semana. ¡Gracias!"
                 </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-sm overflow-hidden">
            <div className="p-10 border-b border-zinc-50 dark:border-zinc-800 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-primary text-3xl filled">inventory_2</span>
                <h3 className="text-2xl font-black tracking-tight">Checklist de Empaque</h3>
              </div>
              <span className="px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-full">Fulfillment</span>
            </div>
            <div className="divide-y divide-zinc-50 dark:divide-zinc-800">
              {[
                { name: 'Aguacate Hass Orgánico', detail: 'Madurez: Semi-firme', qty: 'x4', unit: 'UNITS', img: 'https://picsum.photos/100/100?random=1' },
                { name: 'Papas Ancestrales Rojas', detail: 'Paquete Grande', qty: '2.5', unit: 'KG', img: 'https://picsum.photos/100/100?random=2' },
                { name: 'Miel Silvestre', detail: 'Frasco de Vidrio - 500g', qty: 'x1', unit: 'UNIT', img: 'https://picsum.photos/100/100?random=3' }
              ].map((item, i) => (
                <label key={i} className="flex items-center justify-between p-8 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 cursor-pointer transition-all group">
                  <div className="flex items-center gap-8">
                    <input className="size-8 rounded-xl text-primary focus:ring-primary border-zinc-200 dark:border-zinc-700 bg-transparent" type="checkbox" />
                    <img src={item.img} className="size-16 rounded-2xl object-cover shadow-sm group-hover:scale-110 transition-transform" alt={item.name} />
                    <div>
                      <p className="font-black text-lg group-hover:text-primary transition-colors">{item.name}</p>
                      <p className="text-sm text-zinc-400 font-medium">{item.detail}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black leading-none">{item.qty}</p>
                    <p className="text-[10px] text-zinc-400 font-black uppercase tracking-widest mt-1">{item.unit}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 flex flex-col gap-10">
          <div className="bg-white dark:bg-zinc-900 p-10 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-sm space-y-10">
             <div className="space-y-6">
                <h3 className="text-xl font-black flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary filled">update</span>
                  Estado del Pedido
                </h3>
                <div className="p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-2xl flex items-center gap-4">
                  <div className="size-3 bg-amber-500 rounded-full animate-pulse"></div>
                  <span className="text-amber-700 dark:text-amber-400 font-black uppercase tracking-widest text-[10px]">Preparando</span>
                </div>
             </div>

             <div className="space-y-4">
                <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-2">Cambiar Estado</label>
                <select className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary font-black">
                  <option>Preparando</option>
                  <option>Listo para Recogida</option>
                  <option>Enviado</option>
                  <option>Entregado</option>
                </select>
                <button className="w-full bg-primary text-zinc-900 font-black py-5 rounded-2xl text-lg shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-all">
                  Actualizar Estado
                </button>
                <p className="text-center text-[10px] font-bold text-zinc-400 uppercase tracking-tighter">Se notificará al cliente automáticamente</p>
             </div>
          </div>

          <div className="bg-zinc-900 text-white p-10 rounded-[40px] shadow-2xl space-y-10 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-5">
                <span className="material-symbols-outlined !text-[150px]">receipt_long</span>
             </div>
             <h3 className="text-xl font-black relative z-10">Resumen Financiero</h3>
             <div className="space-y-6 relative z-10">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400 font-bold uppercase tracking-widest">Subtotal</span>
                  <span className="font-black text-lg">$42.50</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400 font-bold uppercase tracking-widest">Envío</span>
                  <span className="font-black text-lg">$5.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400 font-bold uppercase tracking-widest">Fee VID-A (5%)</span>
                  <span className="font-black text-lg text-red-400">-$2.12</span>
                </div>
                <div className="pt-10 border-t border-white/10 flex justify-between items-end">
                   <div>
                      <p className="text-xs font-black uppercase text-primary tracking-widest mb-1">Tus Ganancias</p>
                      <p className="text-5xl font-black tracking-tighter text-primary">$45.38</p>
                   </div>
                   <div className="text-right">
                      <p className="text-[10px] font-black uppercase text-zinc-500">Pago vía</p>
                      <p className="text-sm font-black">MercadoPago</p>
                   </div>
                </div>
             </div>
          </div>

          <div className="flex flex-col gap-4">
             <button className="w-full py-5 bg-zinc-100 dark:bg-zinc-800 rounded-2xl font-black text-zinc-900 dark:text-white hover:bg-zinc-200 transition-all flex items-center justify-center gap-3">
               <span className="material-symbols-outlined text-xl">chat</span>
               Chatear con Cliente
             </button>
             <button className="w-full py-5 bg-red-50 dark:bg-red-950/20 text-red-500 rounded-2xl font-black hover:bg-red-100 transition-all flex items-center justify-center gap-3">
               <span className="material-symbols-outlined text-xl">report</span>
               Reportar Incidencia
             </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default OrderDetail;
