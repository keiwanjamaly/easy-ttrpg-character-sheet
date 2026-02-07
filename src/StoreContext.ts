import { createContext, type Dispatch } from 'react';
import { CharacterSheet } from './types';
import type { RootAction } from './types';

export interface StoreContextType {
    state: CharacterSheet;
    dispatch: Dispatch<RootAction>;
}

export const StoreContext = createContext<StoreContextType | undefined>(undefined);
