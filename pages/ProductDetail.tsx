
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { AppView, Product } from '../types';
import { supabase } from '../supabaseClient';

interface ProductDetailProps {
  onNavigate: (view: string) => void; // Update type to string to match adapter in App
  product?: Product | null;
  addToCart: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ onNavigate, product: initialProduct, addToCart }) => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(initialProduct || null);
  const [loading, setLoading] = useState(!initialProduct);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!product && id) {
      const fetchProduct = async () => {
        setLoading(true);
        const { data, error } = await supabase
          .from('products')
          .select(`
             id, 
             name, 
             price, 
             category, 
             image_url, 
             badge, 
             sku, 
             stock,
             short_description,
             long_description,
             unit_measure,
             profiles (
               full_name,
               region
             )
           `)
          .eq('id', id)
          .single();

        if (data && !error) {
          setProduct({
            id: data.id,
            name: data.name,
            price: data.price,
            producer: (data.profiles as any)?.full_name || 'Productor Local',
            region: (data.profiles as any)?.region || 'Nariño',
            category: data.category,
            image_url: data.image_url,
            image: data.image_url || 'https://via.placeholder.com/300', // fallback for compatibility
            badge: data.badge,
            sku: data.sku,
            stock: data.stock,
            short_description: data.short_description,
            long_description: data.long_description,
            unit_measure: data.unit_measure
          } as Product);
        }
        setLoading(false);
      };

      fetchProduct();
    } else if (initialProduct) {
      setLoading(false);
    }
  }, [id, initialProduct, product]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Producto no encontrado</h2>
        <button
          onClick={() => onNavigate('catalog')}
          className="px-6 py-3 bg-primary text-slate-900 rounded-xl font-bold"
        >
          Volver al Catálogo
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <nav className="flex items-center gap-3 mb-10 text-sm font-medium">
        <button onClick={() => onNavigate('catalog')} className="text-primary hover:underline">Tienda</button>
        <span className="material-symbols-outlined text-zinc-300 text-xs">chevron_right</span>
        <span className="text-zinc-500">{product.category}</span>
        <span className="material-symbols-outlined text-zinc-300 text-xs">chevron_right</span>
        <span className="text-zinc-400">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
        {/* Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="w-full aspect-[4/3] rounded-[40px] overflow-hidden bg-white dark:bg-zinc-800 shadow-2xl relative">
            <img
              src={product.image || 'https://via.placeholder.com/800'}
              className="w-full h-full object-cover"
              alt={product.name}
            />
            {product.badge && (
              <div className="absolute top-8 left-8 bg-primary/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30">
                <span className="text-primary font-black text-xs uppercase tracking-widest">{product.badge}</span>
              </div>
            )}
          </div>
          <div className="grid grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className={`aspect-square rounded-2xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity border-2 ${i === 1 ? 'border-primary' : 'border-transparent'}`}>
                <img src={product.image || `https://picsum.photos/400/400`} className="w-full h-full object-cover" alt="Gallery" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <div className="flex gap-2 mb-3">
              <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-wider">{product.category}</span>
              <span className="px-3 py-1 bg-slate-100 dark:bg-zinc-800 text-slate-500 text-[10px] font-bold rounded-full uppercase tracking-wider">Comercio Justo</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white leading-tight mb-4">{product.name}</h1>
            <div className="flex items-center gap-4">
              <div className="flex flex-col">
                {product.discount && product.discount > 0 && (
                  <span className="text-zinc-400 line-through font-bold text-lg">${product.price.toFixed(2)}</span>
                )}
                <p className="text-3xl font-bold text-slate-900">
                  ${(product.price * (1 - (product.discount || 0) / 100)).toFixed(2)}
                </p>
              </div>

              <div className="h-6 w-px bg-slate-200 dark:bg-zinc-700" />
              <div className="flex items-center text-amber-500 gap-1">
                <span className="material-symbols-outlined filled text-lg">star</span>
                <span className="font-bold text-base">4.8</span>
                <span className="text-xs text-slate-400 font-medium ml-1">(42 reseñas)</span>
              </div>
            </div>
          </div>

          <p className="text-zinc-500 dark:text-zinc-400 text-lg leading-relaxed">
            {product.long_description || product.short_description || 'Sin descripción disponible.'}
          </p>

          <div className="bg-zinc-50 dark:bg-zinc-900 p-8 rounded-[32px] border border-zinc-100 dark:border-zinc-800 flex flex-col gap-8 shadow-inner">
            <div className="flex items-center justify-between">
              <span className="text-sm font-black uppercase text-zinc-400 tracking-widest">Cantidad ({product.unit_measure || 'unidad'})</span>
              <div className="flex items-center gap-6 bg-white dark:bg-zinc-800 p-2 rounded-2xl shadow-sm">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="size-10 flex items-center justify-center bg-zinc-100 dark:bg-zinc-700 rounded-xl hover:bg-primary/20 transition-all font-black text-xl">-</button>
                <span className="w-8 text-center font-black text-2xl">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="size-10 flex items-center justify-center bg-zinc-100 dark:bg-zinc-700 rounded-xl hover:bg-primary/20 transition-all font-black text-xl">+</button>
              </div>
            </div>
            <button
              onClick={() => {
                for (let i = 0; i < qty; i++) addToCart(product!);
                onNavigate('cart');
              }}
              className="w-full bg-primary text-zinc-900 font-black py-5 rounded-2xl text-xl shadow-2xl shadow-primary/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-4 active:scale-95"
            >
              <span className="material-symbols-outlined text-2xl filled">shopping_bag</span>
              Añadir a mi Canasta
            </button>
          </div>

          <div className="flex justify-between items-center px-4 py-6 border-y border-zinc-100 dark:border-zinc-800">
            <div className="flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-primary text-3xl">verified_user</span>
              <span className="text-[10px] font-black uppercase tracking-tighter text-zinc-400">Certificado</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-primary text-3xl">volunteer_activism</span>
              <span className="text-[10px] font-black uppercase tracking-tighter text-zinc-400">Impacto Local</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 pt-24 border-t border-zinc-100 dark:border-zinc-800">
        <div className="lg:col-span-7 space-y-12">
          <h3 className="text-4xl font-black tracking-tight flex items-center gap-4">
            <span className="material-symbols-outlined text-primary text-4xl filled">psychiatry</span>
            Prácticas Agroecológicas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Regeneración de Suelo', desc: 'Usamos abonos orgánicos de lombriz para mantener el suelo rico sin químicos, garantizando la salud de la tierra.', icon: 'compost' },
              { title: 'Café de Sombra', desc: 'Cultivado bajo árboles nativos que preservan hábitats de aves y regulan la temperatura del cultivo.', icon: 'forest' },
              { title: 'Cosecha Selectiva', desc: 'Solo recolectamos granos maduros manualmente para máxima calidad y sabor en cada taza.', icon: 'group_work' },
              { title: 'Conservación de Agua', desc: 'Tratamos y reutilizamos el agua en el proceso, reduciendo el impacto en las cuencas locales.', icon: 'water_drop' }
            ].map((practice, idx) => (
              <div key={idx} className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-sm transition-transform hover:-translate-y-2 duration-300">
                <div className="mb-4 text-primary">
                  <span className="material-symbols-outlined text-4xl">{practice.icon}</span>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">{practice.title}</h4>
                <p className="text-zinc-500 leading-relaxed text-sm">{practice.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-secondary p-10 rounded-[40px] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute -bottom-10 -right-10 text-primary/5 group-hover:scale-110 transition-transform duration-700">
              <span className="material-symbols-outlined !text-[200px]">person_pin_circle</span>
            </div>
            <h3 className="text-3xl font-black mb-8 flex items-center gap-4">
              <span className="material-symbols-outlined text-primary text-3xl filled">person_pin_circle</span>
              Productor Local
            </h3>
            <div className="flex items-center gap-6 mb-8">
              <div className="size-24 rounded-full border-4 border-primary overflow-hidden shadow-xl shrink-0">
                <img src={`https://ui-avatars.com/api/?name=${product.producer || 'P'}&background=random`} className="w-full h-full object-cover" alt="Producer" />
              </div>
              <div>
                <h4 className="text-2xl font-black">{product.producer || 'Productor VID-A'}</h4>
                <p className="text-primary font-bold text-sm">Región {product.region || 'Nariño'}</p>
                <span className="text-[10px] font-black uppercase tracking-widest bg-white/10 px-2 py-1 rounded mt-2 inline-block">Productor Verificado</span>
              </div>
            </div>
            <p className="text-zinc-300 leading-relaxed italic mb-8 text-lg">
              "Para nosotros la finca no es solo un negocio; es una responsabilidad con la tierra. Al elegir nuestro café, apoyas directamente la protección del bosque."
            </p>
            <button
              onClick={() => onNavigate(AppView.PRODUCERS)}
              className="w-full py-4 bg-white/10 border border-white/20 rounded-2xl font-black text-sm hover:bg-white hover:text-secondary transition-all flex items-center justify-center gap-2"
            >
              Conoce su historia completa
              <span className="material-symbols-outlined text-xs">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
