'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { User } from '../lib/types';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    logout: () => Promise<void>;
    useFreeUnlock: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    logout: async () => { },
    useFreeUnlock: async () => { },
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!auth) {
            setLoading(false);
            return;
        }

        const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
            if (fbUser && db) {
                try {
                    const userDoc = await getDoc(doc(db, 'users', fbUser.uid));
                    if (userDoc.exists()) {
                        setUser(userDoc.data() as User);
                    } else {
                        // New user
                        const newUser: User = {
                            uid: fbUser.uid,
                            name: fbUser.displayName || 'Anonymous',
                            photoURL: fbUser.photoURL || '',
                            rating: 5,
                            wallet: 0,
                        };
                        await setDoc(doc(db, 'users', fbUser.uid), newUser);
                        setUser(newUser);
                    }
                } catch (error) {
                    console.error("Error fetching user doc:", error);
                }
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const logout = async () => {
        if (auth) await auth.signOut();
    };

    const useFreeUnlock = async () => {
        if (user && user.wallet >= 0) {
            // In real app, decrement in Firestore
            setUser({ ...user, wallet: user.wallet });
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, logout, useFreeUnlock }}>
            {children}
        </AuthContext.Provider>
    );
};
