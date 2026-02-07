import { useReducer, type ReactNode } from 'react';
import { rootReducer, CharacterSheet } from './types';
import { StoreContext } from './StoreContext';

// 4. Create Provider
interface StoreProviderProps {
    children: ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps) {
    const [state, dispatch] = useReducer(rootReducer, new CharacterSheet());

    return (
        <StoreContext.Provider value={{ state, dispatch }}>
            {children}
        </StoreContext.Provider>
    );
}
