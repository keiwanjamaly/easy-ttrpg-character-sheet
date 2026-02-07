import { useReducer, useEffect, useState, type ReactNode } from 'react';
import { rootReducer, CharacterSheet } from './types';
import { StoreContext } from './StoreContext';
import { compress, decompress } from './utils/compression';

const STORAGE_KEY = 'ttrpg_data';

interface StoreProviderProps {
    children: ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps) {
    const [state, dispatch] = useReducer(rootReducer, new CharacterSheet());
    const [isLoading, setIsLoading] = useState(true);

    // Initial Load
    useEffect(() => {
        const loadData = async () => {
            // 1. Clean URL if needed (remove old lz-string data)
            const url = new URL(window.location.href);
            if (url.searchParams.has('data')) {
                url.searchParams.delete('data');
                window.history.replaceState(null, '', url.toString());
            }

            // 2. Load from LocalStorage
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                try {
                    const data = await decompress(stored);
                    dispatch({ type: 'IMPORT_DATA', payload: data });
                } catch (e) {
                    console.error('Failed to parse state from LocalStorage:', e);
                }
            }
            setIsLoading(false);
        };
        loadData();
    }, []);

    // Auto-Save
    useEffect(() => {
        if (isLoading) return;

        const saveData = async () => {
            try {
                const compressed = await compress(state);
                localStorage.setItem(STORAGE_KEY, compressed);
            } catch (e) {
                console.error('Failed to save state:', e);
            }
        };

        const timeout = setTimeout(saveData, 1000); // Debounce saves
        return () => clearTimeout(timeout);
    }, [state, isLoading]);

    if (isLoading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <StoreContext.Provider value={{ state, dispatch }}>
            {children}
        </StoreContext.Provider>
    );
}
