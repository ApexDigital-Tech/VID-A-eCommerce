
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { Session, User } from '@supabase/supabase-js';

interface AuthContextType {
    session: Session | null;
    user: User | null;
    loading: boolean;
    signOut: () => Promise<void>;
    refreshSession: () => Promise<void>;
    isProducer: boolean;
    isAdmin: boolean;
    role: string | null;
}

const AuthContext = createContext<AuthContextType>({
    session: null,
    user: null,
    loading: true,
    signOut: async () => { },
    refreshSession: async () => { },
    isProducer: false,
    isAdmin: false,
    role: null,
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // 1. Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setLoading(false);
        });

        // 2. Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            setLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    const signOut = async () => {
        await supabase.auth.signOut();
    };

    // Function to refresh the session (useful after role changes)
    const refreshSession = async () => {
        const { data, error } = await supabase.auth.refreshSession();
        if (data.session) {
            setSession(data.session);
        }
    };

    const role = session?.user?.user_metadata?.role || null;
    const isProducer = role === 'producer' || role === 'admin';
    const isAdmin = role === 'admin';

    return (
        <AuthContext.Provider value={{
            session,
            user: session?.user || null,
            loading,
            signOut,
            refreshSession,
            isProducer,
            isAdmin,
            role
        }}>
            {children}
        </AuthContext.Provider>
    );
};
