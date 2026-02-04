
import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AppView, Product } from '../types';
import { supabase } from '../supabaseClient';

interface CatalogPageProps {
  t: any;
  addToCart: (product: Product) => void;
  selectedProducerId?: string | null;
  clearProducer?: () => void;
}

const CatalogPage: React.FC<CatalogPageProps> = ({ t, addToCart, selectedProducerId, clearProducer }) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [producerInfo, setProducerInfo] = useState<any | null>(null);

  // Search and Filter State
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('cat') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'newest');
  const [showFilters, setShowFilters] = useState(false);

  // Unique categories derived from products
  const categories = useMemo(() => {
    const cats = [...new Set(products.map(p => p.category).filter(Boolean))];
    return cats.sort();
  }, [products]);

  useEffect(() => {
    const fetchCatalogData = async () => {
      setLoading(true);

      try {
        // 1. Fetch Products
        let query = supabase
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
              created_at,
              profiles (
                full_name,
                region
              )
            `);

        if (selectedProducerId) {
          query = query.eq('producer_id', selectedProducerId);
        }

        const { data: productsData, error: productsError } = await query;

        if (productsError) throw productsError;

        if (productsData) {
          const mappedProducts: Product[] = productsData.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            producer: (item.profiles as any)?.full_name || 'Productor Local',
            region: (item.profiles as any)?.region || 'Bolivia',
            category: item.category,
            image: item.image_url || 'https://via.placeholder.com/300',
            badge: item.badge,
            sku: item.sku,
            stock: item.stock,
            created_at: item.created_at
          }));
          setProducts(mappedProducts);
        }

        // 2. Fetch Producer Info if selected
        if (selectedProducerId) {
          const { data: producerData, error: producerError } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', selectedProducerId)
            .single();

          if (producerError) throw producerError;
          setProducerInfo(producerData);
        } else {
          setProducerInfo(null);
        }

      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCatalogData();
  }, [selectedProducerId]);

  // Filtered and Sorted Products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.producer.toLowerCase().includes(term) ||
        p.category?.toLowerCase().includes(term) ||
        p.region?.toLowerCase().includes(term)
      );
    }

    // Category filter
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        // Assume products are already sorted by created_at from DB
        break;
    }

    return result;
  }, [products, searchTerm, selectedCategory, sortBy]);

  // Handle search from landing page
  useEffect(() => {
    const q = searchParams.get('q');
    if (q && q !== searchTerm) {
      setSearchTerm(q);
    }
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(prev => {
      if (searchTerm.trim()) {
        prev.set('q', searchTerm);
      } else {
        prev.delete('q');
      }
      return prev;
    });
  };

  const handleCategoryClick = (cat: string) => {
    if (selectedCategory === cat) {
      setSelectedCategory('');
      setSearchParams(prev => { prev.delete('cat'); return prev; });
    } else {
      setSelectedCategory(cat);
      setSearchParams(prev => { prev.set('cat', cat); return prev; });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-10 py-10">

      {/* Producer Header (if Selected) */}
      {selectedProducerId && producerInfo && (
        <div className="bg-slate-900 rounded-[40px] p-8 md:p-12 mb-10 text-white relative overflow-hidden flex flex-col md:flex-row gap-8 items-center border border-slate-800 shadow-2xl">
          <div className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none" style={{ backgroundImage: `url(${producerInfo.cover_image_url || 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1000'})` }}></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent pointer-events-none"></div>

          <div className="relative z-10 shrink-0">
            <div className="size-32 rounded-full border-4 border-white/20 overflow-hidden shadow-2xl">
              <img src={producerInfo.avatar_url || `https://ui-avatars.com/api/?name=${producerInfo.full_name}&background=random`} className="w-full h-full object-cover" alt={producerInfo.full_name} />
            </div>
          </div>

          <div className="relative z-10 flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-2">{producerInfo.full_name}</h1>
              <span className="material-symbols-outlined text-primary text-3xl filled">verified</span>
            </div>
            <p className="text-primary font-bold uppercase tracking-widest text-xs mb-4">{producerInfo.farm_name || 'Finca Vid-A'} • {producerInfo.region || 'Los Andes'}</p>
            <p className="text-slate-300 font-medium max-w-2xl leading-relaxed text-lg">"{producerInfo.bio || 'Cultivando con amor y tradición para llevar lo mejor del campo a tu hogar.'}"</p>
          </div>

          <div className="relative z-10 shrink-0">
            <button
              onClick={clearProducer}
              className="bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white px-6 py-3 rounded-xl font-bold transition-all text-sm flex items-center gap-2"
            >
              <span className="material-symbols-outlined">close</span>
              Ver Todo
            </button>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar productos, productores, categorías..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 font-medium focus:ring-2 focus:ring-primary focus:border-primary transition-all shadow-sm"
            />
          </div>
          <button
            type="submit"
            className="px-8 py-4 bg-primary text-slate-900 font-bold rounded-2xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
          >
            <span className="material-symbols-outlined">search</span>
            Buscar
          </button>
        </div>
      </form>

      {/* Category Chips */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => { setSelectedCategory(''); setSearchParams(prev => { prev.delete('cat'); return prev; }); }}
          className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${!selectedCategory
              ? 'bg-slate-900 text-white shadow-lg'
              : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-400'
            }`}
        >
          Todos
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => handleCategoryClick(cat)}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${selectedCategory === cat
                ? 'bg-primary text-slate-900 shadow-lg shadow-primary/20'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-primary hover:text-primary'
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-1">{t.catalog_title}</h1>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-base">local_mall</span>
              {filteredProducts.length} {t.products_found}
              {searchTerm && <span className="text-primary">• buscando "{searchTerm}"</span>}
              {selectedCategory && <span className="text-primary">• {selectedCategory}</span>}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 border px-5 py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider shadow-sm transition-all ${showFilters ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 hover:border-primary'
                }`}
            >
              <span className="material-symbols-outlined text-base">filter_list</span>
              Filtrar
            </button>
            <select
              value={sortBy}
              onChange={(e) => { setSortBy(e.target.value); setSearchParams(prev => { prev.set('sort', e.target.value); return prev; }); }}
              className="bg-white border border-slate-200 px-5 py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider shadow-sm hover:border-primary transition-all cursor-pointer"
            >
              <option value="newest">Más Recientes</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
              <option value="name">Nombre A-Z</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-primary"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-10 rounded-3xl text-center font-bold border border-red-100">
            Hubo un error al cargar los productos. Por favor reintenta.
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-slate-50 p-20 rounded-3xl text-center border border-slate-100">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">search_off</span>
            <h3 className="text-xl font-bold text-slate-600 mb-2">No se encontraron productos</h3>
            <p className="text-slate-400">Intenta con otra búsqueda o categoría</p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedCategory(''); setSearchParams({}); }}
              className="mt-6 px-6 py-3 bg-primary text-slate-900 font-bold rounded-xl hover:bg-primary/90 transition-all"
            >
              Limpiar Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                <div
                  className="relative w-full aspect-square bg-center bg-cover cursor-pointer"
                  style={{ backgroundImage: `url(${product.image})` }}
                  onClick={() => navigate(`/producto/${product.id}`)}
                >
                  {product.badge && (
                    <span className="absolute top-4 left-4 bg-primary/90 text-slate-900 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest shadow-md">
                      {product.badge}
                    </span>
                  )}
                  {product.category && (
                    <span className="absolute top-4 right-4 bg-white/90 text-slate-700 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest shadow-md backdrop-blur">
                      {product.category}
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                    className="absolute bottom-4 right-4 size-11 bg-white text-slate-900 rounded-xl flex items-center justify-center shadow-lg hover:bg-primary hover:text-slate-900 transition-all scale-0 group-hover:scale-100 active:scale-90"
                  >
                    <span className="material-symbols-outlined filled text-xl">add_shopping_cart</span>
                  </button>
                </div>
                <div className="p-6 flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                    <div className="cursor-pointer" onClick={() => navigate(`/producto/${product.id}`)}>
                      <p className="text-slate-900 text-lg font-bold group-hover:text-primary transition-colors leading-tight mb-0.5">{product.name}</p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate('/productores');
                        }}
                        className="text-slate-400 text-[10px] font-bold uppercase tracking-widest hover:text-primary hover:underline transition-colors text-left"
                      >
                        Por {product.producer}
                      </button>
                    </div>
                    <p className="text-slate-900 text-xl font-bold tracking-tight">${product.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-1 mt-1 text-slate-400">
                    <span className="material-symbols-outlined text-base filled">location_on</span>
                    <span className="text-[11px] font-medium">{product.region}</span>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="mt-4 w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md"
                  >
                    <span className="material-symbols-outlined text-base">add_shopping_cart</span>
                    {t.add_to_cart}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CatalogPage;

