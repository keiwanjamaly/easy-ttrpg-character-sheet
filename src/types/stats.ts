export class StatusPoints {
    current: number = 0;
    max: number = 0;
}

export class Sanity {
    current: number = 0;
    max: number = 99;      // 99 - Cthulhu Mythos
    start: number = 0;     // Typically equals POW
    tempInsane: boolean = false;
    indefInsane: boolean = false;
}

export class Stats {
    hitPoints = new StatusPoints();
    magicPoints = new StatusPoints();
    sanity = new Sanity();
    luck: number = 0;
}

export type StatsAction =
    | { type: 'UPDATE_HP_CURRENT'; value: number }
    | { type: 'UPDATE_HP_MAX'; value: number }
    | { type: 'UPDATE_MP_CURRENT'; value: number }
    | { type: 'UPDATE_MP_MAX'; value: number }
    | { type: 'UPDATE_SANITY_CURRENT'; value: number }
    | { type: 'UPDATE_SANITY_MAX'; value: number }
    | { type: 'UPDATE_SANITY_START'; value: number }
    | { type: 'UPDATE_SANITY_TEMP_INSANE'; value: boolean }
    | { type: 'UPDATE_SANITY_INDEF_INSANE'; value: boolean }
    | { type: 'UPDATE_LUCK'; value: number };

export function statsReducer(state: Stats, action: StatsAction): Stats {
    switch (action.type) {
        case 'UPDATE_HP_CURRENT':
            return { ...state, hitPoints: { ...state.hitPoints, current: action.value } };
        case 'UPDATE_HP_MAX':
            return { ...state, hitPoints: { ...state.hitPoints, max: action.value } };
        case 'UPDATE_MP_CURRENT':
            return { ...state, magicPoints: { ...state.magicPoints, current: action.value } };
        case 'UPDATE_MP_MAX':
            return { ...state, magicPoints: { ...state.magicPoints, max: action.value } };
        case 'UPDATE_SANITY_CURRENT':
            return { ...state, sanity: { ...state.sanity, current: action.value } };
        case 'UPDATE_SANITY_MAX':
            return { ...state, sanity: { ...state.sanity, max: action.value } };
        case 'UPDATE_SANITY_START':
            return { ...state, sanity: { ...state.sanity, start: action.value } };
        case 'UPDATE_SANITY_TEMP_INSANE':
            return { ...state, sanity: { ...state.sanity, tempInsane: action.value } };
        case 'UPDATE_SANITY_INDEF_INSANE':
            return { ...state, sanity: { ...state.sanity, indefInsane: action.value } };
        case 'UPDATE_LUCK':
            return { ...state, luck: action.value };
        default:
            return state;
    }
}
