export class GearAndCash {
    gear: string[] = [];
    spendingLevel: string = "";
    cash: string = "";
    assets: string = "";
}

export type GearAndCashAction =
    | { type: 'UPDATE_GEAR_ITEM'; index: number; value: string }
    | { type: 'ADD_GEAR_ITEM'; value: string }
    | { type: 'REMOVE_GEAR_ITEM'; index: number }
    | { type: 'UPDATE_SPENDING_LEVEL'; value: string }
    | { type: 'UPDATE_CASH'; value: string }
    | { type: 'UPDATE_ASSETS'; value: string };

export function gearAndCashReducer(state: GearAndCash, action: GearAndCashAction): GearAndCash {
    switch (action.type) {
        case 'UPDATE_GEAR_ITEM':
            const newGear = [...state.gear];
            newGear[action.index] = action.value;
            return { ...state, gear: newGear };
        case 'ADD_GEAR_ITEM':
            return { ...state, gear: [...state.gear, action.value] };
        case 'REMOVE_GEAR_ITEM':
            return { ...state, gear: state.gear.filter((_, i) => i !== action.index) };
        case 'UPDATE_SPENDING_LEVEL':
            return { ...state, spendingLevel: action.value };
        case 'UPDATE_CASH':
            return { ...state, cash: action.value };
        case 'UPDATE_ASSETS':
            return { ...state, assets: action.value };
        default:
            return state;
    }
}
