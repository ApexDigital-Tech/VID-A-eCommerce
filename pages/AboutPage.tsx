
import React from 'react';
import { AppView } from '../types';

interface AboutPageProps {
    onNavigate: (view: AppView) => void;
    t: any;
}

const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, t }) => {
    return (
        <div className="max-w-7xl mx-auto px-4 md:px-10 py-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                    Nuestra <span className="text-primary">Misión</span>
                </h1>
                <p className="text-lg text-slate-500 font-medium leading-relaxed">
                    VID-A nace de la necesidad de conectar a los pequeños productores de Nariño directamente con los consumidores conscientes, eliminando intermediarios y garantizando un comercio justo.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                <div className="relative rounded-[40px] overflow-hidden shadow-2xl h-[400px]">
                    <img
                        src="https://images.unsplash.com/photo-1595279450375-9c162602690d?auto=format&fit=crop&q=80&w=800"
                        className="object-cover w-full h-full"
                        alt="Campesino"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-10">
                        <p className="text-white font-bold text-xl">Don José, cultivador de Café en Buesaco</p>
                    </div>
                </div>
                <div className="flex flex-col gap-8">
                    {[
                        { title: 'Comercio Justo', desc: 'Garantizamos que el productor reciba el precio real de su cosecha.' },
                        { title: 'Sostenibilidad', desc: 'Promovemos prácticas agrícolas que protegen nuestros páramos.' },
                        { title: 'Comunidad', desc: 'Creamos lazos duraderos entre el campo y la ciudad.' }
                    ].map((item, i) => (
                        <div key={i} className="flex gap-4">
                            <div className="size-12 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                                <span className="material-symbols-outlined filled">check</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                                <p className="text-slate-500 font-medium">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
