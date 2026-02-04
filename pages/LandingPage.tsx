
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { supabase } from '../supabaseClient';

interface LandingPageProps {
  t: any;
  addToCart: (product: Product) => void;
}

const ProductCard: React.FC<{ product: Product; onClick: () => void; t: any; onAddToCart: () => void }> = ({ product, onClick, t, onAddToCart }) => (
  <div className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-zinc-200/50 transition-all hover:shadow-2xl hover:-translate-y-1">
    <div
      className="relative w-full aspect-square bg-center bg-cover cursor-pointer"
      style={{ backgroundImage: `url(${product.image})` }}
      onClick={onClick}
    >
      {product.badge && (
        <span className="absolute top-3 left-3 bg-primary text-secondary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
          {product.badge}
        </span>
      )}
    </div>
    <div className="p-6 flex flex-col gap-2">
      <div className="flex justify-between items-start">
        <div className="cursor-pointer" onClick={onClick}>
          <p className="text-secondary text-lg font-black group-hover:text-primary transition-colors">{product.name}</p>
          <p className="text-secondary/50 text-xs font-bold uppercase tracking-tight">Por {product.producer}</p>
        </div>
        <p className="text-secondary text-xl font-black tracking-tighter">${product.price.toFixed(2)}</p>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart();
        }}
        className="mt-6 w-full bg-secondary hover:bg-secondary/90 text-white font-black py-3 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-secondary/10"
      >
        <span className="material-symbols-outlined text-lg">add_shopping_cart</span>
        {t.add_to_cart}
      </button>
    </div>
  </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ t, addToCart }) => {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/catalogo?q=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate('/catalogo');
    }
  };

  const handleQuickSearch = (term: string) => {
    navigate(`/catalogo?q=${encodeURIComponent(term)}`);
  };

  useEffect(() => {
    const fetchFeatured = async () => {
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
          profiles (
            full_name
          )
        `)
        .limit(4);

      if (data) {
        const mapped = data.map((item: any) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          category: item.category,
          image: item.image_url || 'https://via.placeholder.com/300',
          badge: item.badge,
          producer: item.profiles?.full_name || 'Productor',
          region: ''
        }));
        setFeaturedProducts(mapped);
      }
      setLoading(false);
    };

    fetchFeatured();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-10 pb-20 mt-6">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-white mb-20 rounded-[40px] shadow-sm border border-slate-100/50">

        {/* Decorative Fresh Elements (Frame Effect) */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <img src="https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&q=80&w=300" className="absolute top-10 -left-10 w-48 md:w-64 opacity-90 rotate-12 drop-shadow-2xl hover:scale-105 transition-transform duration-700" alt="Vegetables" />
          <img src="https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&q=80&w=300" className="absolute top-0 -right-10 w-40 md:w-56 opacity-90 -rotate-12 drop-shadow-2xl hover:scale-105 transition-transform duration-700" alt="Fruits" />
          <img src="https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&q=80&w=250" className="absolute bottom-10 left-[5%] w-32 md:w-44 opacity-80 rotate-45 drop-shadow-xl hover:scale-105 transition-transform duration-700" alt="Leaf" />
          <img src="https://images.unsplash.com/photo-1550828553-e361c4323d33?auto=format&fit=crop&q=80&w=250" className="absolute -bottom-10 right-[10%] w-36 md:w-48 opacity-80 -rotate-12 blur-[1px] drop-shadow-xl hover:scale-105 transition-transform duration-700" alt="Pepper" />
          <div className="absolute top-1/2 left-10 size-4 bg-primary rounded-full animate-bounce delay-700"></div>
          <div className="absolute top-1/3 right-20 size-3 bg-orange-400 rounded-full animate-bounce"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center mt-10">
          <span className="bg-green-50 text-green-600 px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-8 shadow-sm border border-green-100 flex items-center gap-2">
            <span className="animate-pulse">●</span> {t.tagline}
          </span>

          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.05] mb-8 tracking-tighter">
            Compra directamente a <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-600">agricultores locales</span>
          </h1>

          <p className="text-slate-500 text-lg md:text-xl mb-12 leading-relaxed max-w-2xl font-medium">
            Sin intermediarios. Garantizamos productos frescos cosechados esta mañana y entregados directamente en tu puerta.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="w-full max-w-3xl relative group mb-16">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-green-400 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
            <div className="relative bg-white p-3 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex items-center border border-slate-100 hover:border-primary/30 transition-colors">
              <span className="material-symbols-outlined text-slate-300 text-4xl ml-4">search</span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="¿Qué se te antoja hoy? (ej. Café, Fresas, Miel...)"
                className="flex-1 bg-transparent px-4 py-4 text-slate-700 placeholder:text-slate-400 font-bold outline-none text-xl md:text-2xl"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-green-500 text-slate-900 text-sm md:text-base px-8 py-4 rounded-2xl font-black transition-all shadow-lg hover:shadow-primary/40 active:scale-95 flex items-center gap-2"
              >
                BUSCAR
                <span className="material-symbols-outlined text-xl filled">arrow_forward</span>
              </button>
            </div>
            <div className="mt-4 flex gap-4 justify-center text-slate-400 text-xs font-bold uppercase tracking-wider">
              <span>Popular:</span>
              <button type="button" onClick={() => handleQuickSearch('Café')} className="hover:text-primary transition-colors hover:underline">Café</button>
              <button type="button" onClick={() => handleQuickSearch('Miel')} className="hover:text-primary transition-colors hover:underline">Miel</button>
              <button type="button" onClick={() => handleQuickSearch('Aguacate')} className="hover:text-primary transition-colors hover:underline">Aguacate</button>
            </div>
          </form>
        </div>
      </section>

      {/* The Journey Section - Adapted from Cooltiva */}
      <section className="py-20 bg-slate-50 relative overflow-hidden -mx-4 md:-mx-10 px-4 md:px-10">
        <div className="absolute top-0 right-0 p-20 opacity-5">
          <span className="material-symbols-outlined text-[400px]">route</span>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">El Viaje de Origen</h2>
            <p className="text-slate-500 font-medium text-lg max-w-2xl mx-auto">
              Transparencia total en cada etapa. Así garantizamos la frescura extrema que nos caracteriza.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 -z-10 border-t-2 border-dashed border-slate-300"></div>

            {[
              { step: '01', title: 'Cosecha', desc: 'Recolección manual al amanecer en los páramos andinos.', icon: 'agriculture' },
              { step: '02', title: 'Acopio', desc: 'Recepción inmediata en centros locales sin intermediarios.', icon: 'storefront' },
              { step: '03', title: 'Selección', desc: 'Control de calidad riguroso para garantizar lo mejor.', icon: 'verified' },
              { step: '04', title: 'Entrega', desc: 'En tu puerta en menos de 24h. Frescura intacta.', icon: 'local_shipping' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="size-24 rounded-full bg-white border-4 border-white shadow-xl flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform duration-500">
                  <span className="material-symbols-outlined text-4xl text-primary">{item.icon}</span>
                  <div className="absolute -top-2 -right-2 size-8 bg-slate-900 rounded-full flex items-center justify-center text-white font-bold text-sm border-2 border-white">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed max-w-[200px] font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B & B2C Benefits - Adapted from Cooltiva */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="bg-slate-900 rounded-[40px] p-10 md:p-16 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&q=80&w=800')] opacity-20 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"></div>
            <div className="relative z-10">
              <span className="bg-white/10 backdrop-blur text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 inline-block">Para tu Hogar</span>
              <h3 className="text-3xl md:text-4xl font-black mb-6 leading-tight">Salud y Sabor Real para tu Familia</h3>
              <ul className="space-y-4 mb-8">
                {['Productos 100% Orgánicos', 'Apoyo directo a campesinos', 'Recetas y tips semanales'].map(item => (
                  <li key={item} className="flex items-center gap-3 font-medium text-white/80">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
              <button onClick={() => navigate('/catalogo')} className="bg-primary text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-white transition-colors">
                Ver Catálogo Familiar
              </button>
            </div>
          </div>

          <div className="bg-orange-50 rounded-[40px] p-10 md:p-16 text-slate-900 relative overflow-hidden group hover:shadow-2xl transition-all duration-500 border border-orange-100">
            <div className="absolute -bottom-10 -right-10 opacity-10 rotate-12">
              <span className="material-symbols-outlined text-[300px] text-orange-500">restaurant</span>
            </div>
            <div className="relative z-10">
              <span className="bg-orange-200/50 text-orange-800 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 inline-block">Para Negocios</span>
              <h3 className="text-3xl md:text-4xl font-black mb-6 leading-tight">Abastecimiento Premium para Chefs</h3>
              <ul className="space-y-4 mb-8">
                {['Precios Mayoristas Competitivos', 'Trazabilidad para tu Menú', 'Entregas Programadas'].map(item => (
                  <li key={item} className="flex items-center gap-3 font-medium text-slate-600">
                    <span className="material-symbols-outlined text-orange-500">check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
              <button onClick={() => navigate('/catalogo')} className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors">
                Cotizar para mi Restaurante
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Adapted from Cooltiva */}
      <section className="py-20 bg-white border-t border-slate-100 mb-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-black text-center text-slate-900 mb-16">Confían en el Origen</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Chef Laura M.", role: "Restaurante 'Raíces'", quote: "La calidad de los tubérculos andinos ha transformado nuestro menú. Es otro nivel de sabor.", img: "https://ui-avatars.com/api/?name=Laura+M&background=0D8ABC&color=fff" },
              { name: "Carlos R.", role: "Cliente Frecuente", quote: "Saber exactamente quién cultivó mi café de la mañana no tiene precio. El servicio es impecable.", img: "https://ui-avatars.com/api/?name=Carlos+R&background=random" },
              { name: "Bistró Andino", role: "Aliado Gastronómico", quote: "Una alianza estratégica que nos permite ofrecer frescura garantizada y sostenibilidad real.", img: "https://ui-avatars.com/api/?name=Bistro+A&background=random" }
            ].map((t, i) => (
              <div key={i} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:border-primary/20 transition-all">
                <div className="flex gap-1 text-orange-400 mb-4">
                  {[1, 2, 3, 4, 5].map(s => <span key={s} className="material-symbols-outlined filled text-sm">star</span>)}
                </div>
                <p className="text-slate-600 font-medium italic mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.img} className="size-10 rounded-full" alt={t.name} />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{t.name}</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mt-20">
        <div className="flex items-center justify-between px-2 mb-10">
          <h2 className="text-slate-900 text-3xl font-bold tracking-tight">{t.featured_products}</h2>
          <button
            onClick={() => navigate('/catalogo')}
            className="text-primary font-bold text-[11px] uppercase tracking-widest hover:underline underline-offset-4"
          >
            {t.view_full_catalog}
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => navigate(`/producto/${product.id}`)}
                t={t}
                onAddToCart={() => addToCart(product)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Newsletter */}
      <section className="mt-24 bg-slate-900 rounded-[40px] p-8 md:p-16 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute -top-10 -right-10 text-primary/5 rotate-12">
          <span className="material-symbols-outlined !text-[300px]">eco</span>
        </div>
        <div className="max-w-3xl relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight tracking-tight">Únete a nuestra comunidad</h2>
          <p className="text-slate-400 mb-10 text-lg leading-relaxed font-medium">
            Recibe notificaciones sobre nuevas cosechas y conoce a los agricultores de alta montaña.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-lg">
            <input
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/30 h-14 font-medium"
              placeholder="Tu correo electrónico"
              type="email"
            />
            <button className="bg-primary text-slate-900 font-bold px-8 py-4 rounded-xl hover:bg-primary/90 transition-colors h-14 shadow-lg shadow-primary/20">
              Suscribirme
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
