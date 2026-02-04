
import React from 'react';
import { AppView } from '../types';

interface ConfirmationPageProps {
  onNavigate: (view: AppView) => void;
}

const ConfirmationPage: React.FC<ConfirmationPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 text-center relative">
      {/* Background Decor */}
      <div className="absolute top-10 right-0 text-primary/5 rotate-12 -z-10">
        <span className="material-symbols-outlined !text-[300px]">eco</span>
      </div>
      <div className="absolute bottom-10 left-0 text-primary/5 -rotate-12 -z-10">
        <span className="material-symbols-outlined !text-[300px]">volunteer_activism</span>
      </div>

      <div className="flex flex-col items-center gap-10">
        <div className="size-32 rounded-full bg-primary flex items-center justify-center shadow-2xl shadow-primary/40 animate-bounce">
          <span className="material-symbols-outlined text-white !text-7xl font-black">check</span>
        </div>

        <div className="space-y-4">
          <h1 className="text-6xl font-black tracking-tight text-zinc-900 dark:text-white">¡Gracias por apoyar el campo!</h1>
          <p className="text-zinc-500 text-xl max-w-xl mx-auto">Tu pedido ha sido recibido con éxito y está siendo preparado con todo el cuidado de nuestros productores.</p>
        </div>

        <div className="w-full flex flex-col md:flex-row gap-8">
          <div className="flex-1 bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-sm text-left">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Número de Pedido</span>
            <p className="text-3xl font-black mt-2">#VA-10293</p>
          </div>
          <div className="flex-1 bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-sm text-left">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Fecha Estimada</span>
            <p className="text-3xl font-black mt-2 text-primary">24 de Octubre</p>
          </div>
        </div>

        <div className="w-full bg-primary/5 rounded-[40px] p-10 border border-primary/20 flex flex-col md:flex-row items-center gap-8">
          <div className="size-24 bg-primary/20 rounded-full flex items-center justify-center text-primary">
            <span className="material-symbols-outlined !text-5xl filled">volunteer_activism</span>
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-2xl font-black text-zinc-900 dark:text-white mb-2">Tu impacto hoy</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Con esta compra aseguras un pago justo para <span className="font-bold text-primary">3 familias rurales</span> y contribuyes a la reforestación de <span className="font-bold text-primary">2 metros cuadrados</span> de bosque andino. ¡Gracias por ser parte del cambio!
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 w-full max-w-xl">
          <button 
            onClick={() => onNavigate(AppView.LANDING)}
            className="flex-1 bg-primary text-zinc-900 py-5 rounded-[24px] font-black text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all"
          >
            Volver a la tienda
          </button>
          <button 
            onClick={() => onNavigate(AppView.TRACKING)}
            className="flex-1 border-2 border-primary text-primary py-5 rounded-[24px] font-black text-lg hover:bg-primary/5 transition-all"
          >
            Rastrear Pedido
          </button>
        </div>

        <p className="text-zinc-400 text-sm italic">Recibirás un correo de confirmación con los detalles del envío.</p>
      </div>
    </div>
  );
};

export default ConfirmationPage;
