
import React from 'react';
import { AppView } from '../types';

interface TrackingPageProps {
  onNavigate: (view: AppView) => void;
}

const TrackingPage: React.FC<TrackingPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex flex-wrap justify-between items-end gap-6 mb-12">
        <div className="flex flex-col gap-2">
          <h1 className="text-5xl font-black tracking-tight">Rastreo de Pedido #829312</h1>
          <div className="flex items-center gap-3 text-primary text-xl font-bold">
            <span className="material-symbols-outlined animate-pulse">schedule</span>
            Llegada estimada: Hoy, 4:30 PM
          </div>
        </div>
        <div className="flex gap-4">
          <button className="px-8 py-3 bg-zinc-100 dark:bg-zinc-800 rounded-2xl font-black text-sm hover:bg-zinc-200 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">receipt</span>
            Factura
          </button>
          <button className="px-8 py-3 bg-primary text-zinc-900 rounded-2xl font-black text-sm hover:opacity-90 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">chat</span>
            Contactar Productor
          </button>
        </div>
      </div>

      <div className="bg-secondary rounded-[40px] p-10 border border-white/10 mb-12 relative overflow-hidden">
        <div className="relative z-10 space-y-8">
          <div className="flex justify-between items-center text-white">
            <h3 className="text-2xl font-black">Estado del Envío</h3>
            <span className="bg-primary/20 text-primary text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-primary/20">En Tránsito</span>
          </div>
          
          <div className="relative pt-4">
            <div className="h-2 bg-white/10 rounded-full w-full relative">
              <div className="absolute left-0 top-0 h-full bg-primary rounded-full transition-all duration-1000" style={{ width: '75%' }}></div>
            </div>
            <div className="flex justify-between mt-8">
              {[
                { label: 'Confirmado', icon: 'check_circle', active: true },
                { label: 'Preparado', icon: 'package_2', active: true },
                { label: 'En Tránsito', icon: 'local_shipping', active: true, pulse: true },
                { label: 'Entregado', icon: 'home', active: false }
              ].map((step, i) => (
                <div key={i} className={`flex flex-col items-center gap-2 ${step.active ? 'text-primary' : 'text-white/20'}`}>
                  <span className={`material-symbols-outlined text-3xl ${step.pulse ? 'animate-bounce' : ''}`}>{step.icon}</span>
                  <span className="text-[10px] font-black uppercase tracking-tighter">{step.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-8">
          <div className="aspect-video rounded-[40px] bg-zinc-900 border border-white/5 relative overflow-hidden group shadow-2xl">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHHntbgXASNdIK5taZzkS_1hpwyQ4CSFYex1H11lfjY8U7s3vZjRkWEVtrhcTWwSEafTEngqTVGiklfDq8LKmHI7SGzn0FUrb0Tv1B-IJ-YRJ6k7b1SEuFT1SV-mhv6SI335MSLJk5uDQc_sckGzg06vILnJ8z0IY-JTRbGnKkfyVazBW3PciIYGGeHl69WdBDE_m9nvUxkCA1wYSPosmE7JYLReo3cK-AwA8GtxwCat0sQJh8YNHcAiGpjr3-ANdpl8XC8SDa" className="w-full h-full object-cover opacity-40 grayscale group-hover:scale-110 transition-transform duration-[5s]" alt="Route Map" />
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="size-20 bg-primary/20 rounded-full flex items-center justify-center animate-ping"></div>
               <div className="absolute size-6 bg-primary rounded-full border-4 border-white shadow-xl"></div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-10 rounded-[40px] border border-zinc-100 dark:border-zinc-800">
            <h3 className="text-2xl font-black mb-8">Items en camino</h3>
            <div className="divide-y divide-zinc-50 dark:divide-zinc-800">
              <div className="py-6 flex justify-between items-center">
                <div className="flex gap-6">
                  <div className="size-16 rounded-2xl bg-zinc-100 overflow-hidden">
                    <img src="https://picsum.photos/200/200?random=1" className="w-full h-full object-cover" alt="Product" />
                  </div>
                  <div>
                    <p className="font-black text-lg">Aguacate Hass Orgánico</p>
                    <p className="text-zinc-400 text-sm">4 unidades de Finca La Esperanza</p>
                  </div>
                </div>
                <span className="font-black text-xl">$12.50</span>
              </div>
              <div className="py-6 flex justify-between items-center">
                <div className="flex gap-6">
                  <div className="size-16 rounded-2xl bg-zinc-100 overflow-hidden">
                    <img src="https://picsum.photos/200/200?random=2" className="w-full h-full object-cover" alt="Product" />
                  </div>
                  <div>
                    <p className="font-black text-lg">Miel Silvestre</p>
                    <p className="text-zinc-400 text-sm">1 frasco de 500g</p>
                  </div>
                </div>
                <span className="font-black text-xl">$15.00</span>
              </div>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-8">
          <div className="bg-zinc-50 dark:bg-zinc-900 p-10 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-sm">
            <h3 className="text-xl font-black mb-10 tracking-tight">Cronología de Entrega</h3>
            <div className="space-y-12 relative">
              <div className="absolute left-[13px] top-2 bottom-2 w-0.5 bg-zinc-200 dark:bg-zinc-800"></div>
              {[
                { time: '2:15 PM', status: 'En Tránsito', detail: 'Salió de centro de acopio San Gil', active: true },
                { time: '8:45 AM', status: 'Preparado', detail: 'Don Carlos empacó tu pedido en Finca El Mirador', active: true },
                { time: 'Ayer', status: 'Pedido Confirmado', detail: 'Pago verificado correctamente', active: true }
              ].map((event, i) => (
                <div key={i} className="flex gap-8 relative">
                  <div className={`size-7 rounded-full flex items-center justify-center z-10 shrink-0 shadow-lg ${event.active ? 'bg-primary text-zinc-900' : 'bg-zinc-200'}`}>
                    <span className="material-symbols-outlined text-sm font-black">{i === 0 ? 'local_shipping' : 'check'}</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-black text-zinc-900 dark:text-white leading-none">{event.status}</p>
                    <p className="text-xs text-zinc-400 leading-relaxed">{event.detail}</p>
                    <p className="text-[10px] font-black uppercase text-zinc-300 tracking-widest">{event.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-secondary p-10 rounded-[40px] text-white shadow-xl relative overflow-hidden">
             <h4 className="text-sm font-black uppercase tracking-widest text-primary mb-6">Tu Productor</h4>
             <div className="flex items-center gap-4 mb-6">
                <img src="https://picsum.photos/100/100?random=10" className="size-16 rounded-full border-2 border-primary" alt="Producer" />
                <div>
                   <p className="font-black text-lg">Don Carlos Mendez</p>
                   <p className="text-primary/80 text-xs font-bold">Finca El Mirador, Sumapaz</p>
                </div>
             </div>
             <p className="text-sm text-zinc-300 italic leading-relaxed mb-8">"Gracias por apoyar nuestra agricultura sostenible y preferir lo local."</p>
             <button className="w-full py-4 bg-primary/10 border border-primary/20 rounded-2xl text-primary font-black hover:bg-primary/20 transition-all flex items-center justify-center gap-3">
               <span className="material-symbols-outlined text-lg">chat_bubble</span>
               Enviar Mensaje
             </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default TrackingPage;
