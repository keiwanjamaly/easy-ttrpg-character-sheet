export class Characteristic {
    value: number = 0;
    // Derived values (half/fifth) can be calculated on the fly or added as getters if needed logic exists
}

export type CharacteristicAction =
    | { type: 'UPDATE_VALUE'; value: number };

export function characteristicReducer(state: Characteristic, action: CharacteristicAction): Characteristic {
    switch (action.type) {
        case 'UPDATE_VALUE':
            return { ...state, value: action.value };
        default:
            return state;
    }
}

export class Characteristics {
    STR = new Characteristic(); // Strength
    CON = new Characteristic(); // Constitution
    SIZ = new Characteristic(); // Size
    DEX = new Characteristic(); // Dexterity
    APP = new Characteristic(); // Appearance
    INT = new Characteristic(); // Intelligence (Idea)
    POW = new Characteristic(); // Power
    EDU = new Characteristic(); // Education (Know)
    MOV: number = 8;            // Movement Rate default
}

export type CharacteristicName = 'STR' | 'CON' | 'SIZ' | 'DEX' | 'APP' | 'INT' | 'POW' | 'EDU';

export type CharacteristicsAction =
    | { type: 'UPDATE_STR'; value: number }
    | { type: 'UPDATE_CON'; value: number }
    | { type: 'UPDATE_SIZ'; value: number }
    | { type: 'UPDATE_DEX'; value: number }
    | { type: 'UPDATE_APP'; value: number }
    | { type: 'UPDATE_INT'; value: number }
    | { type: 'UPDATE_POW'; value: number }
    | { type: 'UPDATE_EDU'; value: number }
    | { type: 'UPDATE_MOV'; value: number };

export function characteristicsReducer(state: Characteristics, action: CharacteristicsAction): Characteristics {
    switch (action.type) {
        case 'UPDATE_STR':
            return { ...state, STR: { ...state.STR, value: action.value } };
        case 'UPDATE_CON':
            return { ...state, CON: { ...state.CON, value: action.value } };
        case 'UPDATE_SIZ':
            return { ...state, SIZ: { ...state.SIZ, value: action.value } };
        case 'UPDATE_DEX':
            return { ...state, DEX: { ...state.DEX, value: action.value } };
        case 'UPDATE_APP':
            return { ...state, APP: { ...state.APP, value: action.value } };
        case 'UPDATE_INT':
            return { ...state, INT: { ...state.INT, value: action.value } };
        case 'UPDATE_POW':
            return { ...state, POW: { ...state.POW, value: action.value } };
        case 'UPDATE_EDU':
            return { ...state, EDU: { ...state.EDU, value: action.value } };
        case 'UPDATE_MOV':
            return { ...state, MOV: action.value };
        default:
            return state;
    }
}
