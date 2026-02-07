import { useReducer, useEffect, type ReactNode } from 'react';
import LZString from 'lz-string';
import { rootReducer, CharacterSheet } from './types';
import { StoreContext } from './StoreContext';

function init(initialState: CharacterSheet): CharacterSheet {
    const params = new URLSearchParams(window.location.search);
    const data = params.get('data');
    if (data) {
        try {
            const decompressed = LZString.decompressFromEncodedURIComponent(data);
            if (decompressed) {
                return JSON.parse(decompressed);
            }
        } catch (e) {
            console.warn('Failed to parse state from URL:', e);
        }
    }
    return initialState;
}

// 4. Create Provider
interface StoreProviderProps {
    children: ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps) {
    const [state, dispatch] = useReducer(rootReducer, new CharacterSheet(), init);

    useEffect(() => {
        const json = JSON.stringify(state);
        const compressed = LZString.compressToEncodedURIComponent(json);
        const url = new URL(window.location.href);
        url.searchParams.set('data', compressed);
        window.history.replaceState(null, '', url.toString());
    }, [state]);

    return (
        <StoreContext.Provider value={{ state, dispatch }}>
            {children}
        </StoreContext.Provider>
    );
}
