
import React, { useEffect, useState } from 'react';
import { AppView, Product } from '../types';
import { supabase } from '../supabaseClient';
import { useAuth } from '../context/AuthContext';

interface InventoryPageProps {
  onNavigate: (view: AppView) => void;
  user: any;
  onSelectProduct?: (product: Product) => void;
}

interface ExtendedProduct extends Product {
  producer_name?: string;
  producer_id?: string;
}

const InventoryPage: React.FC<InventoryPageProps> = ({ onNavigate, user, onSelectProduct }) => {
  const { isAdmin } = useAuth();
  const [products, setProducts] = useState<ExtendedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  // Form State
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: 'Vegetales',
    stock: '',
    sku: '',
    image_url: '',
    badge: '',
    short_description: '',
    long_description: '',
    unit_measure: 'kg',
    discount: '0'
  });

  const fetchInventory = async () => {
    if (!user?.id) return;
    setLoading(true);

    try {
      let query = supabase
        .from('products')
        .select(`
          *,
          profiles:producer_id (full_name)
        `)
        .order('created_at', { ascending: false });

      // If NOT admin, filter by producer_id
      if (!isAdmin) {
        query = query.eq('producer_id', user.id);
      }

      const { data, error } = await query;

      if (error) {
        console.error('Error fetching inventory:', error);
        return;
      }

      if (data) {
        setProducts(data.map((p: any) => ({
          id: p.id,
          name: p.name,
          price: p.price,
          category: p.category,
          image: p.image_url || 'https://via.placeholder.com/300',
          stock: p.stock,
          sku: p.sku,
          badge: p.badge,
          producer: p.profiles?.full_name || 'Sin productor',
          producer_name: p.profiles?.full_name || 'Sin productor',
          producer_id: p.producer_id,
          region: 'Nariño',
          unit_measure: p.unit_measure,
          discount: p.discount,
          short_description: p.short_description,
          long_description: p.long_description
        })));
      }
    } catch (err) {
      console.error('Error fetching inventory:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, [isAdmin]);

  const handleEdit = (product: Product) => {
    setEditingProductId(product.id);
    setNewProduct({
      name: product.name,
      price: product.price.toString(),
      category: product.category,
      stock: (product.stock || 0).toString(),
      sku: product.sku || '',
      image_url: product.image || '',
      badge: product.badge || '',
      short_description: product.short_description || '',
      long_description: (product as any).long_description || '',
      unit_measure: product.unit_measure || 'kg',
      discount: (product.discount || 0).toString()
    });
    setShowForm(true);
    setFormError(null);
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setIsSubmitting(true);

    if (!user?.id) {
      setFormError('Debes iniciar sesión para añadir productos.');
      setIsSubmitting(false);
      return;
    }

    try {
      // 1. Ensure profile exists (to satisfy foreign key constraint) - Skip if editing
      if (!editingProductId) {
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('id')
          .eq('id', user.id)
          .single();

        if (profileError && profileError.code === 'PGRST116') { // PGRST116 means no row found
          // Create profile logic...
          const { error: insertProfileError } = await supabase
            .from('profiles')
            .insert([{
              id: user.id,
              full_name: user.email?.split('@')[0] || 'Productor',
              region: 'Nariño'
            }]);
          if (insertProfileError) throw new Error(`No se pudo crear el perfil: ${insertProfileError.message}`);
        } else if (profileError) {
          throw profileError;
        }
      }

      // 2. Prepare Data
      const priceNum = parseFloat(newProduct.price);
      const stockNum = parseInt(newProduct.stock);
      const discountNum = parseFloat(newProduct.discount);

      const productData = {
        name: newProduct.name,
        price: isNaN(priceNum) ? 0 : priceNum,
        category: newProduct.category,
        stock: isNaN(stockNum) ? 0 : stockNum,
        sku: newProduct.sku,
        image_url: newProduct.image_url,
        badge: newProduct.badge,
        producer_id: user.id,
        short_description: newProduct.short_description,
        long_description: newProduct.long_description,
        unit_measure: newProduct.unit_measure,
        discount: isNaN(discountNum) ? 0 : discountNum
      };

      let error;

      if (editingProductId) {
        // Update
        const { error: updateError } = await supabase
          .from('products')
          .update(productData)
          .eq('id', editingProductId);
        error = updateError;
      } else {
        // Insert
        const { error: insertError } = await supabase
          .from('products')
          .insert([productData]);
        error = insertError;
      }

      if (error) throw error;

      // Success
      setShowForm(false);
      setEditingProductId(null);
      setNewProduct({
        name: '', price: '', category: 'Vegetales', stock: '', sku: '', image_url: '', badge: '',
        short_description: '', long_description: '', unit_measure: 'kg', discount: '0'
      });
      fetchInventory();
    } catch (err: any) {
      console.error('Error en el proceso:', err);
      setFormError(`Error: ${err.message || err.code}`);
      alert(`Hubo un problema: ${err.message || err.code}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) {
        alert('No se pudo eliminar el producto: ' + error.message);
      } else {
        fetchInventory();
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-10 py-10">
      <div className="flex flex-wrap justify-between items-end gap-6 mb-10">
        <div className="flex flex-col gap-2">
          <h1 className="text-5xl font-black tracking-tight">
            {isAdmin ? 'Catálogo Global' : 'Mi Inventario'}
          </h1>
          <p className="text-zinc-500 text-lg">
            {isAdmin
              ? 'Visualiza y gestiona todos los productos de la plataforma.'
              : 'Gestiona tus productos, niveles de stock y precios.'}
          </p>
        </div>
        <button
          onClick={() => {
            setShowForm(true);
            setFormError(null);
          }}
          className="flex items-center justify-center gap-3 px-8 py-4 bg-primary text-zinc-900 font-black rounded-2xl shadow-2xl shadow-primary/20 hover:scale-105 transition-all"
        >
          <span className="material-symbols-outlined text-xl">add_circle</span>
          Añadir Nuevo Producto
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-zinc-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-2xl rounded-[48px] p-10 md:p-14 shadow-2xl border border-zinc-100 dark:border-zinc-800 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl font-black">{editingProductId ? 'Editar Producto' : 'Nuevo Producto'}</h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingProductId(null);
                  setNewProduct({
                    name: '', price: '', category: 'Vegetales', stock: '', sku: '', image_url: '', badge: '',
                    short_description: '', long_description: '', unit_measure: 'kg', discount: '0'
                  });
                }}
                className="size-12 rounded-2xl bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-zinc-900 transition-all"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {formError && (
              <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-bold border border-red-100">
                {formError}
              </div>
            )}

            <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-4">Nombre del Producto</label>
                <input
                  required
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl px-6 py-4 focus:ring-4 focus:ring-primary/20 transition-all font-bold"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  placeholder="Ej: Café Especial"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-4">Precio ($)</label>
                <input
                  required
                  type="number"
                  step="0.01"
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl px-6 py-4 focus:ring-4 focus:ring-primary/20 transition-all font-bold"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                  placeholder="0.00"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-4">Unidad de Medida</label>
                <select
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl px-6 py-4 focus:ring-4 focus:ring-primary/20 transition-all font-bold"
                  value={newProduct.unit_measure}
                  onChange={(e) => setNewProduct({ ...newProduct, unit_measure: e.target.value })}
                >
                  <option value="kg">Kilogramo (kg)</option>
                  <option value="lb">Libra (lb)</option>
                  <option value="unidad">Unidad</option>
                  <option value="litro">Litro (L)</option>
                  <option value="g">Gramo (g)</option>
                  <option value="manojo">Manojo</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-4">Stock Inicial</label>
                <input
                  required
                  type="number"
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl px-6 py-4 focus:ring-4 focus:ring-primary/20 transition-all font-bold"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                  placeholder="0"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-4">Descuento (%)</label>
                <input
                  type="number"
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl px-6 py-4 focus:ring-4 focus:ring-primary/20 transition-all font-bold"
                  value={newProduct.discount}
                  onChange={(e) => setNewProduct({ ...newProduct, discount: e.target.value })}
                  placeholder="0"
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-4">Descripción Corta</label>
                <input
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl px-6 py-4 focus:ring-4 focus:ring-primary/20 transition-all font-bold text-sm"
                  value={newProduct.short_description}
                  onChange={(e) => setNewProduct({ ...newProduct, short_description: e.target.value })}
                  placeholder="Ej: Café de altura con notas florales (Max 100 caracteres)"
                  maxLength={100}
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-4">Descripción Detallada</label>
                <textarea
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl px-6 py-4 focus:ring-4 focus:ring-primary/20 transition-all font-medium min-h-[100px]"
                  value={newProduct.long_description}
                  onChange={(e) => setNewProduct({ ...newProduct, long_description: e.target.value })}
                  placeholder="Cuenta la historia de tu producto..."
                />
              </div>

              <div className="md:col-span-1 space-y-2">
                <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-4">Categoría</label>
                <select
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl px-6 py-4 focus:ring-4 focus:ring-primary/20 transition-all font-bold"
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                >
                  <option>Vegetales</option>
                  <option>Frutas</option>
                  <option>Café</option>
                  <option>Miel</option>
                  <option>Lácteos</option>
                  <option>Procesados</option>
                  <option>Tubérculos</option>
                </select>
              </div>

              <div className="md:col-span-1 space-y-2">
                <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-4">SKU / Código</label>
                <input
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl px-6 py-4 focus:ring-4 focus:ring-primary/20 transition-all font-bold"
                  value={newProduct.sku}
                  onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                  placeholder="CAF-001"
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-4">URL de la Imagen</label>
                <input
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl px-6 py-4 focus:ring-4 focus:ring-primary/20 transition-all font-bold"
                  value={newProduct.image_url}
                  onChange={(e) => setNewProduct({ ...newProduct, image_url: e.target.value })}
                  placeholder="https://images.com/..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`md:col-span-2 w-full bg-primary text-zinc-900 py-6 rounded-[24px] font-black text-xl shadow-2xl shadow-primary/30 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-zinc-900"></div>
                    {editingProductId ? 'Guardar Cambios' : 'Publicando...'}
                  </div>
                ) : (
                  editingProductId ? 'Guardar Cambios' : 'Publicar Producto'
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-zinc-900 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
          </div>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="text-zinc-400 text-[10px] font-black uppercase tracking-widest border-b border-zinc-50 dark:border-zinc-800">
                <th className="px-10 py-6">Producto</th>
                {isAdmin && <th className="px-6 py-6">Productor</th>}
                <th className="px-10 py-6">Categoría</th>
                <th className="px-10 py-6">Stock</th>
                <th className="px-10 py-6">Precio</th>
                <th className="px-10 py-6 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50 dark:divide-zinc-800">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={isAdmin ? 6 : 5} className="px-10 py-20 text-center text-zinc-400 font-bold">
                    {isAdmin ? 'No hay productos en la plataforma.' : 'Aún no has publicado productos.'}
                  </td>
                </tr>
              ) : products.map(product => (
                <tr key={product.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors group">
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-4">
                      <div
                        onClick={() => onSelectProduct && onSelectProduct(product)}
                        className="size-16 rounded-2xl bg-center bg-cover border border-zinc-100 cursor-pointer hover:scale-110 transition-transform shadow-sm"
                        style={{ backgroundImage: `url(${product.image})` }}
                      />
                      <div>
                        <p className="font-black text-lg">{product.name}</p>
                        <p className="text-xs text-zinc-400 font-medium">SKU: {product.sku}</p>
                      </div>
                    </div>
                  </td>
                  {isAdmin && (
                    <td className="px-6 py-6">
                      <span className="px-3 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-bold">
                        {product.producer_name || product.producer}
                      </span>
                    </td>
                  )}
                  <td className="px-10 py-6 text-sm font-bold text-zinc-500">{product.category}</td>
                  <td className="px-10 py-6">
                    <span className={`text-lg font-black ${product.stock && product.stock < 10 ? 'text-orange-500' : 'text-zinc-900 dark:text-white'}`}>
                      {product.stock} unidades
                    </span>
                  </td>
                  <td className="px-10 py-6 font-black text-xl text-primary">${product.price.toFixed(2)}</td>
                  <td className="px-10 py-6 text-right">
                    <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEdit(product)}
                        className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl hover:text-primary transition-all"
                      >
                        <span className="material-symbols-outlined text-lg">edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl hover:text-red-500 transition-all"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default InventoryPage;
