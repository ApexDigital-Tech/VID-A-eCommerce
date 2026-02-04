
import React, { useState } from 'react';
import { AppView } from '../types';
import { Language } from '../App';
import { supabase } from '../supabaseClient';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  isProducer: boolean;
  onToggleMode: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
  t: any;
  user?: any;
  cartCount?: number;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate, isProducer, onToggleMode, lang, setLang, t, user, cartCount = 0 }) => {
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onNavigate(AppView.LANDING);
    setShowUserMenu(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-zinc-900 border-b border-slate-100 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => onNavigate(isProducer ? AppView.PRODUCER_DASHBOARD : AppView.LANDING)}
          >
            {/* Logo Image enlarged */}
            <div className="h-14 w-auto md:h-20">
              <img
                src="/logo.png"
                alt="VID-A Logo"
                className="h-full w-auto object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.nextElementSibling!.classList.remove('hidden');
                }}
              />
              <span className="text-secondary text-3xl font-black tracking-tight hidden">VID-A</span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {isProducer ? (
              <>
                <button onClick={() => onNavigate(AppView.PRODUCER_DASHBOARD)} className={`text-sm font-bold hover:text-primary transition-colors ${currentView === AppView.PRODUCER_DASHBOARD ? 'text-primary' : 'text-secondary/60'}`}>{t.nav_summary}</button>
                <button onClick={() => onNavigate(AppView.PRODUCER_INVENTORY)} className={`text-sm font-bold hover:text-primary transition-colors ${currentView === AppView.PRODUCER_INVENTORY ? 'text-primary' : 'text-secondary/60'}`}>{t.nav_inventory}</button>
                <button onClick={() => onNavigate(AppView.PRODUCER_ORDERS)} className={`text-sm font-bold hover:text-primary transition-colors ${currentView === AppView.PRODUCER_ORDERS ? 'text-primary' : 'text-secondary/60'}`}>{t.nav_orders}</button>
              </>
            ) : (
              <>
                <button onClick={() => onNavigate(AppView.CATALOG)} className={`text-sm font-bold hover:text-primary transition-colors ${currentView === AppView.CATALOG ? 'text-primary' : 'text-secondary/60'}`}>{t.nav_catalog}</button>
                <button onClick={() => onNavigate(AppView.PRODUCERS)} className={`text-sm font-bold hover:text-primary transition-colors ${currentView === AppView.PRODUCERS ? 'text-primary' : 'text-secondary/60'}`}>{t.nav_producers}</button>
                <button onClick={() => onNavigate(AppView.ABOUT)} className={`text-sm font-bold hover:text-primary transition-colors ${currentView === AppView.ABOUT ? 'text-primary' : 'text-secondary/60'}`}>{t.nav_about}</button>
              </>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary/5 text-[10px] font-black uppercase tracking-widest hover:bg-secondary/10 transition-all"
            >
              <span className="material-symbols-outlined text-sm">language</span>
              {lang}
            </button>
            {showLangMenu && (
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-2xl shadow-2xl border border-zinc-100 overflow-hidden flex flex-col z-[60]">
                {(['es', 'en', 'pt'] as Language[]).map(l => (
                  <button
                    key={l}
                    onClick={() => { setLang(l); setShowLangMenu(false); }}
                    className={`px-4 py-2 text-left text-xs font-bold hover:bg-primary/10 hover:text-primary transition-colors ${lang === l ? 'text-primary' : 'text-secondary'}`}
                  >
                    {t[`lang_${l}`]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Admin Panel Button */}
          {user?.user_metadata?.role === 'admin' && (
            <button
              onClick={() => onNavigate('admin-dashboard' as any)}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-600 text-white text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-violet-500/30"
            >
              <span className="material-symbols-outlined text-xs">admin_panel_settings</span>
              Panel Admin
            </button>
          )}

          {/* Producer Mode Button */}
          {user?.user_metadata?.role === 'producer' && (
            <button
              onClick={onToggleMode}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-white text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-secondary/20"
            >
              <span className="material-symbols-outlined text-xs">{isProducer ? 'person' : 'store'}</span>
              {isProducer ? t.mode_buyer : t.mode_producer}
            </button>
          )}

          <div className="flex gap-2 relative">
            {!isProducer && (
              <button
                onClick={() => onNavigate(AppView.CART)}
                className="relative p-2 rounded-xl bg-secondary/5 text-secondary hover:bg-primary/20 hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined">shopping_cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 size-5 bg-primary rounded-full border-2 border-backgroundLight text-[10px] font-black flex items-center justify-center text-zinc-900">
                    {cartCount}
                  </span>
                )}
              </button>
            )}

            <button
              onClick={user ? () => setShowUserMenu(!showUserMenu) : () => onNavigate(AppView.AUTH)}
              className={`p-2 rounded-xl bg-secondary/5 hover:bg-primary/20 hover:text-primary transition-colors ${user ? 'text-primary' : 'text-secondary'}`}
            >
              <span className="material-symbols-outlined">{user ? 'account_circle' : 'person'}</span>
            </button>

            {showUserMenu && user && (
              <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-2xl border border-zinc-100 overflow-hidden flex flex-col z-[60]">
                <div className="px-5 py-4 border-b border-zinc-50">
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest leading-none mb-1">Sesión activa</p>
                  <p className="text-xs font-bold truncate text-secondary">{user.email}</p>
                  {user?.user_metadata?.role && (
                    <span className={`inline-block mt-2 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${user.user_metadata.role === 'admin'
                        ? 'bg-violet-100 text-violet-600'
                        : user.user_metadata.role === 'producer'
                          ? 'bg-green-100 text-green-600'
                          : 'bg-zinc-100 text-zinc-600'
                      }`}>
                      {user.user_metadata.role === 'admin' ? 'Administrador' : user.user_metadata.role === 'producer' ? 'Productor' : 'Comprador'}
                    </span>
                  )}
                </div>

                {/* Admin Link */}
                {user?.user_metadata?.role === 'admin' && (
                  <button
                    onClick={() => { onNavigate('admin-dashboard' as any); setShowUserMenu(false); }}
                    className="px-5 py-3 text-left text-xs font-bold hover:bg-violet-50 transition-colors flex items-center gap-2 text-violet-600"
                  >
                    <span className="material-symbols-outlined text-base">admin_panel_settings</span>
                    Panel Admin
                  </button>
                )}

                {/* Producer Link */}
                {(user?.user_metadata?.role === 'producer' || user?.user_metadata?.role === 'admin') && (
                  <button
                    onClick={() => { onNavigate('producer-dashboard' as any); setShowUserMenu(false); }}
                    className="px-5 py-3 text-left text-xs font-bold hover:bg-green-50 transition-colors flex items-center gap-2 text-green-600"
                  >
                    <span className="material-symbols-outlined text-base">store</span>
                    Modo Productor
                  </button>
                )}

                <button
                  onClick={() => { onNavigate(isProducer ? AppView.PRODUCER_SETTINGS : AppView.LANDING); setShowUserMenu(false); }}
                  className="px-5 py-3 text-left text-xs font-bold hover:bg-zinc-50 transition-colors"
                >
                  Mi Perfil
                </button>
                <button
                  onClick={handleLogout}
                  className="px-5 py-3 text-left text-xs font-bold text-red-500 hover:bg-red-50 transition-colors"
                >
                  Cerrar Sesión
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
