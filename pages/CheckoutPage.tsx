import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    fullName: user?.user_metadata?.full_name || '',
    phone: '',
    address: '',
    city: 'La Paz',
    neighborhood: '',
    notes: ''
  });

  const shipping = cart.length > 0 ? 5.00 : 0;
  const total = cartTotal + shipping;

  const handleCheckout = () => {
    // Here we would create the order in Supabase
    // For now, let's simulate success
    setTimeout(() => {
      clearCart();
      navigate('/confirmacion');
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8 space-y-12">
          <div className="space-y-4">
            <h1 className="text-5xl font-black tracking-tight">Finalizar Compra</h1>
            <p className="text-zinc-500 text-lg">Completa tu pedido y apoya a los productores locales.</p>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-10 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-sm space-y-10">
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-black flex items-center gap-3">
                  <span className="size-8 rounded-full bg-primary text-zinc-900 flex items-center justify-center text-sm font-black">1</span>
                  Información de Entrega
                </h2>
                <div className="w-1/3 h-1 bg-zinc-100 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-1/3"></div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-2">Nombre Completo</label>
                  <input
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary font-bold"
                    placeholder="Ej. Juan Pérez"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-2">Teléfono / Celular</label>
                  <input
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary font-bold"
                    placeholder="+591 60000000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2 col-span-2">
                  <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-2">Dirección Exacta</label>
                  <input
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary font-bold"
                    placeholder="Calle, Número, Edificio, Referencia"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-2">Ciudad / Departamento</label>
                  <select
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary font-bold"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  >
                    <option>La Paz</option>
                    <option>El Alto</option>
                    <option>Cochabamba</option>
                    <option>Santa Cruz de la Sierra</option>
                    <option>Oruro</option>
                    <option>Sucre</option>
                    <option>Tarija</option>
                    <option>Potosí</option>
                    <option>Beni</option>
                    <option>Pando</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-2">Barrio / Zona</label>
                  <input
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary font-bold"
                    placeholder="Ej. Sopocachi"
                    value={formData.neighborhood}
                    onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="p-8 bg-primary/5 rounded-[32px] border border-primary/20 space-y-4">
              <div className="flex items-center gap-3 text-primary">
                <span className="material-symbols-outlined filled">eco</span>
                <h3 className="font-bold">Nota para el Productor</h3>
              </div>
              <textarea
                className="w-full bg-white dark:bg-zinc-800 border-none rounded-2xl p-6 focus:ring-2 focus:ring-primary text-sm font-medium"
                placeholder="Ej. Dejar en recepción si no estoy."
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>
          </div>

          <div className="flex justify-between items-center pt-8">
            <button
              onClick={() => navigate('/carrito')}
              className="text-zinc-400 font-bold hover:text-zinc-900 transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              Volver a la canasta
            </button>
            <button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className="px-12 py-5 bg-primary text-zinc-900 rounded-2xl font-black text-lg shadow-2xl shadow-primary/30 hover:scale-105 transition-all flex items-center gap-3 active:scale-95 disabled:opacity-50"
            >
              Confirmar y Pagar
              <span className="material-symbols-outlined filled">check_circle</span>
            </button>
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-sm sticky top-24">
            <h3 className="text-xl font-black mb-8 flex items-center gap-3">
              <span className="material-symbols-outlined filled text-primary">shopping_basket</span>
              Resumen del Pedido
            </h3>
            <div className="space-y-6">
              {cart.length === 0 ? (
                <p className="text-zinc-400 text-center text-sm">No hay productos en el pedido</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center group">
                    <div className="flex gap-4">
                      <div className="size-12 rounded-xl bg-zinc-50 flex items-center justify-center text-primary overflow-hidden">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="material-symbols-outlined text-xl">potted_plant</span>
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-sm line-clamp-1 w-[120px]">{item.name}</p>
                        <p className="text-[10px] text-zinc-400 font-black uppercase">Cant: {item.qty}</p>
                      </div>
                    </div>
                    <span className="font-black text-zinc-900 dark:text-white">${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))
              )}
            </div>
            <div className="mt-10 pt-8 border-t border-zinc-100 dark:border-zinc-800 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 font-bold text-xs uppercase tracking-widest">Subtotal</span>
                <span className="font-black">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 font-bold text-xs uppercase tracking-widest">Entrega Local</span>
                <span className="font-black text-primary">${shipping.toFixed(2)}</span>
              </div>
              <div className="pt-6 flex justify-between items-center border-t border-zinc-50 dark:border-zinc-800">
                <span className="text-2xl font-black">Total</span>
                <span className="text-3xl font-black text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CheckoutPage;
