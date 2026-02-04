
import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { AppView } from '../types';

interface AuthPageProps {
    onNavigate: (view: AppView) => void;
    t: any;
}

const AuthPage: React.FC<AuthPageProps> = ({ onNavigate, t }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<'buyer' | 'producer'>('buyer');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        let result;
        if (isLogin) {
            result = await supabase.auth.signInWithPassword({ email, password });
        } else {
            // Sign Up
            result = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: { role } // Store in user_metadata for easy access
                }
            });

            // If signup successful, also create profile in the profiles table
            if (!result.error && result.data.user) {
                const { error: profileError } = await supabase.from('profiles').insert([{
                    id: result.data.user.id,
                    full_name: email.split('@')[0],
                    role: role,
                    region: 'Nariño'
                }]);

                if (profileError) {
                    console.error('Error creating profile:', profileError);
                }
            }
        }

        if (result.error) {
            setError(result.error.message);
        } else {
            onNavigate(AppView.LANDING);
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-6">
            <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-[48px] p-10 md:p-14 shadow-2xl border border-zinc-100 dark:border-zinc-800">
                <div className="text-center mb-10">
                    <div className="size-16 bg-primary rounded-3xl flex items-center justify-center text-zinc-900 mx-auto mb-6 shadow-xl shadow-primary/20">
                        <span className="material-symbols-outlined text-4xl filled">eco</span>
                    </div>
                    <h1 className="text-4xl font-black tracking-tight mb-2">
                        {isLogin ? '¡Bienvenido de nuevo!' : 'Únete a VID-A'}
                    </h1>
                    <p className="text-zinc-500 font-medium">
                        {isLogin ? 'Accede a lo mejor del campo' : 'Empieza tu camino agroecológico'}
                    </p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold border border-red-100 flex items-center gap-3">
                        <span className="material-symbols-outlined text-lg">error</span>
                        {error}
                    </div>
                )}

                {!isLogin && (
                    <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1.5 rounded-2xl mb-8">
                        <button
                            onClick={() => setRole('buyer')}
                            className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${role === 'buyer' ? 'bg-white dark:bg-zinc-700 shadow-sm text-secondary' : 'text-zinc-400'}`}
                        >
                            Comprador
                        </button>
                        <button
                            onClick={() => setRole('producer')}
                            className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${role === 'producer' ? 'bg-white dark:bg-zinc-700 shadow-sm text-secondary' : 'text-zinc-400'}`}
                        >
                            Productor
                        </button>
                    </div>
                )}

                <form onSubmit={handleAuth} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-4">Email</label>
                        <input
                            className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl px-6 py-4 focus:ring-4 focus:ring-primary/20 transition-all font-bold"
                            type="email"
                            placeholder="tu@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase text-zinc-400 tracking-widest ml-4">Contraseña</label>
                        <input
                            className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl px-6 py-4 focus:ring-4 focus:ring-primary/20 transition-all font-bold"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-zinc-900 py-5 rounded-2xl font-black text-xl shadow-2xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:scale-100"
                    >
                        {loading ? (
                            <div className="size-6 border-2 border-zinc-900/20 border-t-zinc-900 rounded-full animate-spin"></div>
                        ) : (
                            <>
                                {isLogin ? 'Entrar' : 'Registrarme'}
                                <span className="material-symbols-outlined filled">arrow_forward</span>
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-zinc-500 font-bold mb-4">
                        {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
                    </p>
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-primary font-black uppercase tracking-widest text-xs hover:underline underline-offset-8"
                    >
                        {isLogin ? 'Crear una cuenta ahora' : 'Iniciar sesión'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
