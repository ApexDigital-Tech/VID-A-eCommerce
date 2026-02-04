
import React, { useEffect, useState } from 'react';
import { AppView } from '../types';
import { supabase } from '../supabaseClient';

interface ProfileSettingsProps {
   onNavigate: (view: AppView) => void;
   user: any;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ onNavigate, user }) => {
   const [loading, setLoading] = useState(true);
   const [saving, setSaving] = useState(false);
   const [profile, setProfile] = useState({
      full_name: '',
      farm_name: '',
      bio: '',
      region: 'Nariño',
      phone: '',
      avatar_url: '',
      cover_image_url: ''
   });

   useEffect(() => {
      const fetchProfile = async () => {
         if (!user?.id) return;
         setLoading(true);
         const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();

         if (data) {
            setProfile({
               full_name: data.full_name || '',
               farm_name: data.farm_name || '',
               bio: data.bio || '',
               region: data.region || 'Nariño',
               phone: data.phone || '',
               avatar_url: data.avatar_url || '',
               cover_image_url: data.cover_image_url || ''
            });
         }
         setLoading(false);
      };
      fetchProfile();
   }, [user]);

   const handleSave = async () => {
      if (!user?.id) return;
      setSaving(true);

      const { error } = await supabase
         .from('profiles')
         .upsert({
            id: user.id,
            ...profile,
            updated_at: new Date()
         });

      if (error) {
         alert('Error al guardar: ' + error.message);
      } else {
         alert('Perfil actualizado con éxito');
      }
      setSaving(false);
   };

   const handleChange = (field: string, value: string) => {
      setProfile(prev => ({ ...prev, [field]: value }));
   };

   if (loading) return <div className="p-20 text-center"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-primary mx-auto"></div></div>;

   return (
      <div className="max-w-7xl mx-auto px-10 py-10 flex flex-col md:flex-row gap-12">
         <aside className="w-64 shrink-0 space-y-2">
            <h2 className="text-2xl font-black mb-8">Configuración</h2>
            <button className="w-full text-left p-4 rounded-2xl bg-primary/10 text-primary font-black flex items-center gap-3">
               <span className="material-symbols-outlined filled">person</span> Perfil General
            </button>
            <button className="w-full text-left p-4 rounded-2xl text-zinc-500 hover:bg-zinc-100 transition-all flex items-center gap-3">
               <span className="material-symbols-outlined">description</span> Historia
            </button>
            <div className="pt-8 mt-8 border-t border-zinc-100">
               <button
                  onClick={() => supabase.auth.signOut().then(() => onNavigate(AppView.LANDING))}
                  className="w-full text-left p-4 rounded-2xl text-red-500 hover:bg-red-50 transition-all flex items-center gap-3 font-bold"
               >
                  <span className="material-symbols-outlined">logout</span> Cerrar Sesión
               </button>
            </div>
         </aside>

         <main className="flex-1 max-w-4xl space-y-12 pb-24">
            <div className="flex justify-between items-end">
               <div className="space-y-1">
                  <h1 className="text-5xl font-black tracking-tight">Perfil de Productor</h1>
                  <p className="text-zinc-500 text-lg">Administra cómo te ven tus clientes en la plataforma.</p>
               </div>
               <div className="flex gap-4">
                  <button
                     onClick={handleSave}
                     disabled={saving}
                     className="px-8 py-3 rounded-2xl bg-primary text-zinc-900 font-black shadow-xl shadow-primary/20 hover:scale-105 transition-all flex items-center gap-2"
                  >
                     {saving && <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-zinc-900"></div>}
                     Guardar Cambios
                  </button>
               </div>
            </div>

            <section className="space-y-6">
               <h3 className="text-xl font-black flex items-center gap-3"><span className="material-symbols-outlined text-primary">image</span> Imagen de Marca (URLs)</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-2">Foto de Portada (URL)</label>
                     <input
                        className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary font-bold"
                        value={profile.cover_image_url}
                        onChange={(e) => handleChange('cover_image_url', e.target.value)}
                        placeholder="https://..."
                     />
                     {profile.cover_image_url && <img src={profile.cover_image_url} className="h-32 w-full object-cover rounded-xl mt-2" alt="Cover" />}
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-2">Logo / Avatar (URL)</label>
                     <input
                        className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary font-bold"
                        value={profile.avatar_url}
                        onChange={(e) => handleChange('avatar_url', e.target.value)}
                        placeholder="https://..."
                     />
                     {profile.avatar_url && <img src={profile.avatar_url} className="h-20 w-20 object-cover rounded-full mt-2 border-2 border-white shadow-md" alt="Avatar" />}
                  </div>
               </div>
            </section>

            <section className="bg-white dark:bg-zinc-900 p-10 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-sm space-y-10">
               <h3 className="text-2xl font-black flex items-center gap-3"><span className="material-symbols-outlined text-primary filled">storefront</span> Información General</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                     <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-2">Nombre del Productor (Tú)</label>
                     <input
                        className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary font-bold"
                        value={profile.full_name}
                        onChange={(e) => handleChange('full_name', e.target.value)}
                     />
                  </div>
                  <div className="space-y-3">
                     <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-2">Nombre de la Finca / Marca</label>
                     <input
                        className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary font-bold"
                        value={profile.farm_name}
                        onChange={(e) => handleChange('farm_name', e.target.value)}
                        placeholder="Ej. Finca La Esperanza"
                     />
                  </div>
                  <div className="space-y-3">
                     <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-2">Región / Vereda</label>
                     <input
                        className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary font-bold"
                        value={profile.region}
                        onChange={(e) => handleChange('region', e.target.value)}
                     />
                  </div>
                  <div className="space-y-3">
                     <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-2">Teléfono de Contacto</label>
                     <input
                        className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary font-bold"
                        value={profile.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                     />
                  </div>
                  <div className="space-y-3 col-span-1 md:col-span-2">
                     <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-2">Biografía / Historia (Se verá en tu perfil)</label>
                     <textarea
                        className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary font-medium min-h-[150px]"
                        value={profile.bio}
                        onChange={(e) => handleChange('bio', e.target.value)}
                        placeholder="Cuenta tu historia, cuánto tiempo llevas cultivando, qué te hace especial..."
                     />
                  </div>
               </div>
            </section>
         </main>
      </div>
   );
};

export default ProfileSettings;
