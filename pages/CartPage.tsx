import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();

  const shipping = cart.length > 0 ? 5.00 : 0;
  // cartTotal comes from context, usually subtotal. Let's assume context calculates subtotal.
  const total = cartTotal + shipping;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex flex-col gap-2 mb-10">
        <h1 className="text-5xl font-black tracking-tight">Tu Canasta</h1>
        <p className="text-zinc-500 text-lg">
          {cart.length === 0 ? 'Tu canasta está vacía.' : `Tienes ${cart.length} productos de fincas agroecológicas.`}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 flex flex-col gap-6">
          {cart.length === 0 ? (
            <div className="bg-white dark:bg-zinc-900 p-20 rounded-[40px] border border-dotted border-zinc-200 text-center">
              <span className="material-symbols-outlined text-6xl text-zinc-200 mb-4">shopping_basket</span>
              <p className="text-zinc-400 font-bold">Explora el catálogo para añadir productos frescos.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex flex-col md:flex-row items-center gap-8 bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all group">
                <img src={item.image} className="size-24 rounded-2xl object-cover shadow-lg" alt={item.name} />
                <div className="flex-1 text-center md:text-left">
                  <span className="text-[10px] font-black text-primary uppercase tracking-widest bg-primary/10 px-2 py-1 rounded-full mb-2 inline-block">Agroecológico</span>
                  <h3 className="text-xl font-bold">{item.name}</h3>
                  <p className="text-zinc-400 text-sm">{item.producer}</p>
                </div>
                <div className="flex items-center gap-6 bg-zinc-50 dark:bg-zinc-800 p-2 rounded-2xl border border-zinc-100 dark:border-zinc-700">
                  <button onClick={() => updateQuantity(item.id, item.qty - 1)} className="size-10 flex items-center justify-center font-black text-lg hover:text-primary transition-colors">-</button>
                  <span className="w-8 text-center font-black text-xl">{item.qty}</span>
                  <button onClick={() => updateQuantity(item.id, item.qty + 1)} className="size-10 flex items-center justify-center font-black text-lg hover:text-primary transition-colors">+</button>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black">${(item.price * item.qty).toFixed(2)}</p>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 text-xs font-bold uppercase mt-1 tracking-widest flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">delete</span> Eliminar
                  </button>
                </div>
              </div>
            ))
          )}

          <button
            onClick={() => navigate('/catalogo')}
            className="flex items-center gap-3 text-primary font-black mt-8 group"
          >
            <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
            Seguir comprando
          </button>
        </div>

        <aside className="lg:col-span-4">
          <div className="bg-white dark:bg-zinc-900 p-10 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-2xl sticky top-24">
            <h2 className="text-3xl font-black mb-8">Resumen</h2>
            <div className="space-y-6 pb-8 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 font-bold uppercase text-xs tracking-widest">Subtotal</span>
                <span className="text-xl font-black">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 font-bold uppercase text-xs tracking-widest">Envío Estimado</span>
                <span className="text-xl font-black text-primary">${shipping.toFixed(2)}</span>
              </div>
            </div>
            <div className="py-8 flex justify-between items-center">
              <span className="text-2xl font-black">Total</span>
              <span className="text-4xl font-black text-primary">${total.toFixed(2)}</span>
            </div>
            <button
              disabled={cart.length === 0}
              onClick={() => navigate('/checkout')}
              className="w-full bg-primary text-zinc-900 py-6 rounded-[24px] font-black text-xl shadow-2xl shadow-primary/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50 disabled:grayscale disabled:scale-100"
            >
              Proceder al Pago
              <span className="material-symbols-outlined filled">arrow_forward</span>
            </button>
            <div className="mt-8 flex items-center justify-center gap-2 text-zinc-400">
              <span className="material-symbols-outlined text-sm">lock</span>
              <span className="text-[10px] font-black uppercase tracking-widest">Pago 100% Seguro</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CartPage;
