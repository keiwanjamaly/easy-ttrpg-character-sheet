export class Weapon {
    name: string = "";
    skillName: string = "Fighting (Brawl)";
    damage: string = "1d3";
    range?: string;
    attacksPerRound: number = 1;
    ammo: number = 0;
    malfunction: number = 100;
}

export class Combat {
    damageBonus: string = "0";
    build: number = 0;
    dodge: number = 0;
}

export type CombatAction =
    | { type: 'UPDATE_COMBAT_DAMAGE_BONUS'; value: string }
    | { type: 'UPDATE_COMBAT_BUILD'; value: number }
    | { type: 'UPDATE_COMBAT_DODGE'; value: number };

export function combatReducer(state: Combat, action: CombatAction): Combat {
    switch (action.type) {
        case 'UPDATE_COMBAT_DAMAGE_BONUS':
            return { ...state, damageBonus: action.value };
        case 'UPDATE_COMBAT_BUILD':
            return { ...state, build: action.value };
        case 'UPDATE_COMBAT_DODGE':
            return { ...state, dodge: action.value };
        default:
            return state;
    }
}

export type WeaponsAction =
    | { type: 'ADD_WEAPON'; weapon: Weapon }
    | { type: 'REMOVE_WEAPON'; index: number }
    | { type: 'UPDATE_WEAPON'; index: number; weapon: Partial<Weapon> };

export function weaponsReducer(state: Weapon[], action: WeaponsAction): Weapon[] {
    switch (action.type) {
        case 'ADD_WEAPON':
            return [...state, action.weapon];
        case 'REMOVE_WEAPON':
            return state.filter((_, i) => i !== action.index);
        case 'UPDATE_WEAPON':
            return state.map((w, i) =>
                i === action.index ? { ...w, ...action.weapon } : w
            );
        default:
            return state;
    }
}
