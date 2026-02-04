
import React, { useEffect, useState } from 'react';
import { AppView } from '../types';
import { supabase } from '../supabaseClient';

interface ProducersPageProps {
    onNavigate: (view: AppView) => void;
    t: any;
    onSelectProducer?: (id: string) => void;
}

const ProducersPage: React.FC<ProducersPageProps> = ({ onNavigate, t, onSelectProducer }) => {
    const [producers, setProducers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducers = async () => {
            setLoading(true);
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('role', 'producer');

            if (data) {
                setProducers(data);
            }
            setLoading(false);
        };

        fetchProducers();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-10 py-12">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
                    Nuestros <span className="text-primary">Productores</span>
                </h1>
                <p className="text-lg text-slate-500 font-medium max-w-2xl mx-auto">
                    Conoce a las familias que cultivan tus alimentos con amor y respeto por la tierra.
                </p>
            </div>

            {loading ? (
                <div className="flex justify-center">
                    <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-primary"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {producers.length > 0 ? producers.map((producer) => (
                        <div
                            key={producer.id}
                            onClick={() => onSelectProducer && onSelectProducer(producer.id)}
                            className="bg-white rounded-[32px] p-2 border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 group cursor-pointer"
                        >
                            <div className="h-48 rounded-[24px] bg-slate-100 overflow-hidden relative">
                                {/* Placeholder for producer image - using a generic nature one or avatar */}
                                <img
                                    src={producer.avatar_url || producer.cover_image_url || `https://ui-avatars.com/api/?name=${producer.full_name}&background=random&size=200`}
                                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                                    alt={producer.full_name}
                                />
                                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-slate-900">
                                    {producer.region || 'Nariño'}
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-slate-900 mb-1">{producer.full_name}</h3>
                                <p className="text-slate-400 text-sm font-medium mb-4">Productor Certificado • {producer.region || 'Los Andes'}</p>
                                <button className="w-full py-3 rounded-xl bg-slate-50 text-slate-900 font-bold text-sm hover:bg-primary hover:text-white transition-colors">
                                    Ver Productos
                                </button>
                            </div>
                        </div>
                    )) : (
                        <div className="col-span-full text-center py-20 text-slate-400 font-medium">
                            No hay productores registrados públicamente aún.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ProducersPage;
