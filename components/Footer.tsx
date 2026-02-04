
import React from 'react';

interface FooterProps {
  t: any;
}

const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="bg-secondary text-white pt-24 pb-12 rounded-t-[60px] mt-10">
      <div className="max-w-7xl mx-auto px-4 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/10 pb-16">
        <div className="col-span-1 md:col-span-4 flex flex-col items-start gap-6">
          <img src="/logo.png" alt="VID-A" className="h-24 w-auto brightness-0 invert opacity-90" />
          <p className="text-white/70 text-base leading-relaxed max-w-sm font-medium">
            {t.footer_mission}
          </p>
          <div className="flex gap-3">
            <a className="size-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-secondary transition-all hover:scale-110" href="#">
              <span className="material-symbols-outlined text-xl">public</span>
            </a>
            <a className="size-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-secondary transition-all hover:scale-110" href="#">
              <span className="material-symbols-outlined text-xl">camera_alt</span>
            </a>
            <a className="size-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-secondary transition-all hover:scale-110" href="#">
              <span className="material-symbols-outlined text-xl">mail</span>
            </a>
          </div>
        </div>

        <div className="col-span-1 md:col-span-2 md:col-start-7">
          <h5 className="font-bold text-base text-primary mb-6">{t.footer_buy}</h5>
          <ul className="space-y-4 text-white/60 font-medium">
            <li><a className="hover:text-white hover:translate-x-1 transition-all inline-block" href="#">{t.cat_daily}</a></li>
            <li><a className="hover:text-white hover:translate-x-1 transition-all inline-block" href="#">{t.cat_certified}</a></li>
            <li><a className="hover:text-white hover:translate-x-1 transition-all inline-block" href="#">{t.cat_fair_trade}</a></li>
            <li><a className="hover:text-white hover:translate-x-1 transition-all inline-block" href="#">Cestas de Regalo</a></li>
          </ul>
        </div>

        <div className="col-span-1 md:col-span-2">
          <h5 className="font-bold text-base text-primary mb-6">{t.footer_about}</h5>
          <ul className="space-y-4 text-white/60 font-medium">
            <li><a className="hover:text-white hover:translate-x-1 transition-all inline-block" href="#">{t.nav_about}</a></li>
            <li><a className="hover:text-white hover:translate-x-1 transition-all inline-block" href="#">{t.nav_producers}</a></li>
            <li><a className="hover:text-white hover:translate-x-1 transition-all inline-block" href="#">Impacto Social</a></li>
            <li><a className="hover:text-white hover:translate-x-1 transition-all inline-block" href="#">Blog</a></li>
          </ul>
        </div>

        <div className="col-span-1 md:col-span-2">
          <h5 className="font-bold text-base text-primary mb-6">Legal</h5>
          <ul className="space-y-4 text-white/60 font-medium">
            <li><a className="hover:text-white hover:translate-x-1 transition-all inline-block" href="#">Términos</a></li>
            <li><a className="hover:text-white hover:translate-x-1 transition-all inline-block" href="#">Privacidad</a></li>
            <li><a className="hover:text-white hover:translate-x-1 transition-all inline-block" href="#">Envíos</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/30 text-xs font-bold uppercase tracking-widest">
        <p>© 2025 VID-A Origen de Altura. Todos los derechos reservados.</p>
        <div className="flex gap-6">
          <span>Hecho con 💚 en Los Andes</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
