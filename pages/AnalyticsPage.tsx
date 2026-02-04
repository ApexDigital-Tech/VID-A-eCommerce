
import React from 'react';
import { AppView } from '../types';

interface AnalyticsPageProps {
  onNavigate: (view: AppView) => void;
}

const AnalyticsPage: React.FC<AnalyticsPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-10 py-10">
       <div className="flex flex-wrap justify-between items-end gap-6 mb-12">
        <div className="flex flex-col gap-2">
          <h1 className="text-5xl font-black tracking-tight">Estadísticas de Venta</h1>
          <p className="text-zinc-500 text-lg">Monitorea el crecimiento de tu agro-negocio.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-zinc-100 dark:bg-zinc-800 rounded-2xl px-6 py-3 flex items-center gap-3 cursor-pointer hover:bg-zinc-200 transition-all">
             <span className="material-symbols-outlined text-zinc-400">calendar_today</span>
             <span className="text-sm font-bold">Oct 1, 2023 - Oct 31, 2023</span>
             <span className="material-symbols-outlined text-zinc-400 text-sm">expand_more</span>
          </div>
          <button className="px-8 py-3 bg-primary text-zinc-900 rounded-2xl font-black text-sm shadow-xl shadow-primary/20 flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">download</span>
            Reporte PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {[
          { label: 'Venta Bruta', val: '$12,450.00', trend: '+12.5%', up: true },
          { label: 'Beneficio Neto', val: '$8,320.00', trend: '+8.2%', up: true },
          { label: 'Valor Ticket Prom.', val: '$45.50', trend: '+3.1%', up: true },
          { label: 'Total Pedidos', val: '274', trend: '-1.5%', up: false }
        ].map((kpi, i) => (
          <div key={i} className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-sm">
            <p className="text-[10px] font-black uppercase text-zinc-400 tracking-widest mb-2">{kpi.label}</p>
            <div className="flex items-end justify-between">
               <p className="text-3xl font-black tracking-tighter">{kpi.val}</p>
               <span className={`text-xs font-black flex items-center gap-1 ${kpi.up ? 'text-primary' : 'text-red-500'}`}>
                 {kpi.trend}
                 <span className="material-symbols-outlined text-sm">{kpi.up ? 'trending_up' : 'trending_down'}</span>
               </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
         <div className="lg:col-span-8 bg-white dark:bg-zinc-900 p-10 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-sm">
            <div className="flex justify-between items-center mb-10">
               <div>
                  <h3 className="text-2xl font-black">Rendimiento Mensual</h3>
                  <p className="text-sm text-zinc-400 font-medium">Crecimiento de ingresos Oct 2023</p>
               </div>
               <div className="flex gap-6">
                  <div className="flex items-center gap-2">
                     <div className="size-3 rounded-full bg-primary"></div>
                     <span className="text-[10px] font-black uppercase text-zinc-400">Este Mes</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="size-3 rounded-full bg-zinc-200"></div>
                     <span className="text-[10px] font-black uppercase text-zinc-400">Mes Anterior</span>
                  </div>
               </div>
            </div>
            {/* Visual simulation of a chart */}
            <div className="h-64 flex items-end gap-2 px-4 relative">
               <div className="absolute inset-0 grid grid-rows-4 items-center">
                  <div className="border-b border-zinc-50 dark:border-zinc-800 h-px w-full"></div>
                  <div className="border-b border-zinc-50 dark:border-zinc-800 h-px w-full"></div>
                  <div className="border-b border-zinc-50 dark:border-zinc-800 h-px w-full"></div>
                  <div className="border-b border-zinc-50 dark:border-zinc-800 h-px w-full"></div>
               </div>
               {[30, 45, 25, 60, 85, 40, 55, 90, 75, 45, 65, 80].map((h, i) => (
                  <div key={i} className="flex-1 group relative z-10 flex flex-col items-center gap-1">
                     <div className="w-full bg-primary/20 group-hover:bg-primary transition-all rounded-t-lg" style={{ height: `${h}%` }}></div>
                     <div className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-t-lg" style={{ height: `${h * 0.7}%` }}></div>
                  </div>
               ))}
            </div>
         </div>
         <div className="lg:col-span-4 bg-white dark:bg-zinc-900 p-10 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-sm">
            <h3 className="text-2xl font-black mb-8">Ventas por Categoría</h3>
            <div className="space-y-8">
               {[
                 { label: 'Granos de Café', perc: 45, color: '#37ec13' },
                 { label: 'Vegetales Frescos', perc: 35, color: '#1b4332' },
                 { label: 'Preservas & Miel', perc: 20, color: '#8b4513' }
               ].map((cat, i) => (
                 <div key={i} className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-bold">
                       <span>{cat.label}</span>
                       <span className="font-black">{cat.perc}%</span>
                    </div>
                    <div className="w-full h-3 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                       <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${cat.perc}%`, backgroundColor: cat.color }}></div>
                    </div>
                 </div>
               ))}
            </div>
            <div className="mt-12 flex justify-center">
               <div className="size-40 rounded-full border-[16px] border-primary flex items-center justify-center shadow-2xl relative">
                  <div className="absolute inset-0 border-[16px] border-secondary/20 rounded-full rotate-45 border-l-transparent border-t-transparent"></div>
                  <div className="text-center">
                    <p className="text-3xl font-black leading-none">100%</p>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1">Total</p>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
