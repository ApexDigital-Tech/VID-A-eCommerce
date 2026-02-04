import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Product } from './types';
import { useAuth } from './context/AuthContext';
import { useCart } from './context/CartContext';
import LandingPage from './pages/LandingPage';
import CatalogPage from './pages/CatalogPage';
import ProducerDashboard from './pages/ProducerDashboard';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ConfirmationPage from './pages/ConfirmationPage';
import TrackingPage from './pages/TrackingPage';
import InventoryPage from './pages/InventoryPage';
import OrderManagement from './pages/OrderManagement';
import OrderDetail from './pages/OrderDetail';
import AnalyticsPage from './pages/AnalyticsPage';
import ProfileSettings from './pages/ProfileSettings';
import AuthPage from './pages/AuthPage';
import AboutPage from './pages/AboutPage';
import ProducersPage from './pages/ProducersPage';
import Navbar from './components/Navbar';
import ProducerLayout from './components/layouts/ProducerLayout';
import AdminLayout from './components/layouts/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import Footer from './components/Footer';
import { translations } from './translations';
import { supabase } from './supabaseClient';

export type Language = 'es' | 'en' | 'pt';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('es');
  const [selectedProducerId, setSelectedProducerId] = useState<string | null>(null);

  const navigate = useNavigate();
  const location = useLocation();
  const t = translations[lang];
  const { cart, addToCart } = useCart();
  const { session, user, isProducer } = useAuth();

  // Helper to simulate old onNavigate for components that still use it
  const navigateToProp = (view: string) => {
    switch (view) {
      case 'landing': navigate('/'); break;
      case 'catalog': navigate('/catalogo'); break;
      case 'cart': navigate('/carrito'); break;
      case 'checkout': navigate('/checkout'); break;
      case 'confirmation': navigate('/confirmacion'); break;
      case 'tracking': navigate('/rastreo'); break;
      case 'auth': navigate('/auth'); break;
      case 'about': navigate('/nosotros'); break;
      case 'producers': navigate('/productores'); break;
      case 'producer-dashboard': navigate('/productor/dashboard'); break;
      case 'producer-inventory': navigate('/productor/inventario'); break;
      case 'producer-orders': navigate('/productor/pedidos'); break;
      case 'producer-analytics': navigate('/productor/analisis'); break;
      case 'producer-settings': navigate('/productor/perfil'); break;
      case 'admin-dashboard': navigate('/admin/dashboard'); break;
      default: navigate('/');
    }
  };

  // Track mode for producer toggle in navbar (legacy)
  const [isProducerMode, setIsProducerMode] = useState(false);

  useEffect(() => {
    if (location.pathname.startsWith('/productor')) {
      setIsProducerMode(true);
    } else if (location.pathname.startsWith('/admin')) {
      setIsProducerMode(false);
    } else {
      setIsProducerMode(false);
    }
  }, [location.pathname]);

  const toggleMode = () => {
    const userRole = session?.user?.user_metadata?.role;
    if (isProducerMode) {
      navigate('/');
      setIsProducerMode(false);
    } else {
      if (userRole === 'admin') {
        navigate('/admin/dashboard');
      } else if (userRole === 'producer') {
        navigate('/productor/dashboard');
        setIsProducerMode(true);
      } else {
        navigate('/auth');
      }
    }
  };

  const handleSelectProducer = (producerId: string) => {
    setSelectedProducerId(producerId);
    navigate('/catalogo');
    window.scrollTo(0, 0);
  };

  const handleSelectProduct = (product: Product) => {
    navigate(`/producto/${product.id}`);
    window.scrollTo(0, 0);
  };

  const commonProps = {
    onNavigate: navigateToProp,
    t,
    addToCart,
    cart,
    user: user
  };

  // Protected Route for Producers
  const ProtectedProducerRoute = ({ children }: { children: JSX.Element }) => {
    if (!session) return <Navigate to="/auth" />;
    const role = session.user?.user_metadata?.role;
    if (role !== 'producer' && role !== 'admin') return <Navigate to="/" />;
    return children;
  };

  // Protected Route for Admin Superusers
  const ProtectedAdminRoute = ({ children }: { children: JSX.Element }) => {
    if (!session) return <Navigate to="/auth" />;
    if (session.user?.user_metadata?.role !== 'admin') return <Navigate to="/" />;
    return children;
  };

  // Map current path to AppView
  const getCurrentView = (): string => {
    const path = location.pathname;
    if (path === '/') return 'landing';
    if (path.startsWith('/catalogo')) return 'catalog';
    if (path.startsWith('/producto')) return 'product-detail';
    if (path.startsWith('/carrito')) return 'cart';
    if (path.startsWith('/checkout')) return 'checkout';
    if (path.startsWith('/confirmacion')) return 'confirmation';
    if (path.startsWith('/rastreo')) return 'tracking';
    if (path.startsWith('/auth')) return 'auth';
    if (path.startsWith('/nosotros')) return 'about';
    if (path === '/productores') return 'producers';

    if (path.startsWith('/productor/dashboard')) return 'producer-dashboard';
    if (path.startsWith('/productor/inventario')) return 'producer-inventory';
    if (path.startsWith('/productor/pedidos')) return 'producer-orders';
    if (path.startsWith('/productor/analisis')) return 'producer-analytics';
    if (path.startsWith('/productor/perfil')) return 'producer-settings';

    if (path.startsWith('/admin')) return 'admin';

    return 'landing';
  };

  // Detect page type for layout selection
  const isAdminPage = location.pathname.startsWith('/admin');
  const isProducerPage = location.pathname.startsWith('/productor');

  // ADMIN Pages - use AdminLayout
  if (isAdminPage && session) {
    return (
      <AdminLayout>
        <Routes>
          <Route path="/admin/dashboard" element={<ProtectedAdminRoute><AdminDashboard /></ProtectedAdminRoute>} />
          <Route path="/admin/usuarios" element={<ProtectedAdminRoute><AdminUsersPage /></ProtectedAdminRoute>} />
          <Route path="/admin/productores" element={<ProtectedAdminRoute><AdminUsersPage /></ProtectedAdminRoute>} />
          <Route path="/admin/pedidos" element={<ProtectedAdminRoute><OrderManagement {...commonProps} /></ProtectedAdminRoute>} />
          <Route path="/admin/productos" element={<ProtectedAdminRoute><InventoryPage {...commonProps} onSelectProduct={handleSelectProduct} /></ProtectedAdminRoute>} />
          <Route path="/admin/configuracion" element={<ProtectedAdminRoute><ProfileSettings {...commonProps} /></ProtectedAdminRoute>} />
          <Route path="*" element={<Navigate to="/admin/dashboard" />} />
        </Routes>
      </AdminLayout>
    );
  }

  // PRODUCER Pages - use ProducerLayout
  if (isProducerPage && session) {
    return (
      <ProducerLayout>
        <Routes>
          <Route path="/productor/dashboard" element={<ProtectedProducerRoute><ProducerDashboard /></ProtectedProducerRoute>} />
          <Route path="/productor/inventario" element={<ProtectedProducerRoute><InventoryPage {...commonProps} onSelectProduct={handleSelectProduct} /></ProtectedProducerRoute>} />
          <Route path="/productor/pedidos" element={<ProtectedProducerRoute><OrderManagement {...commonProps} /></ProtectedProducerRoute>} />
          <Route path="/productor/pedidos/:id" element={<ProtectedProducerRoute><OrderDetail {...commonProps} /></ProtectedProducerRoute>} />
          <Route path="/productor/analisis" element={<ProtectedProducerRoute><AnalyticsPage {...commonProps} /></ProtectedProducerRoute>} />
          <Route path="/productor/perfil" element={<ProtectedProducerRoute><ProfileSettings {...commonProps} /></ProtectedProducerRoute>} />
          <Route path="*" element={<Navigate to="/productor/dashboard" />} />
        </Routes>
      </ProducerLayout>
    );
  }

  // PUBLIC Pages - Standard layout with Navbar and Footer
  return (
    <div className="flex flex-col min-h-screen bg-backgroundLight">
      <Navbar
        currentView={getCurrentView() as any}
        onNavigate={navigateToProp}
        isProducer={isProducerMode}
        onToggleMode={toggleMode}
        lang={lang}
        setLang={setLang}
        t={t}
        user={session?.user}
        cartCount={cart.reduce((acc, item) => acc + item.qty, 0)}
      />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage {...commonProps} />} />
          <Route path="/catalogo" element={
            <CatalogPage
              {...commonProps}
              selectedProducerId={selectedProducerId}
              clearProducer={() => setSelectedProducerId(null)}
            />
          } />
          <Route path="/producto/:id" element={<ProductDetail {...commonProps} />} />
          <Route path="/carrito" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/confirmacion" element={<ConfirmationPage {...commonProps} />} />
          <Route path="/rastreo" element={<TrackingPage {...commonProps} />} />
          <Route path="/auth" element={<AuthPage onNavigate={navigateToProp} t={t} />} />
          <Route path="/nosotros" element={<AboutPage {...commonProps} />} />
          <Route path="/productores" element={<ProducersPage {...commonProps} onSelectProducer={handleSelectProducer} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer t={t} />
    </div>
  );
};

export default App;
