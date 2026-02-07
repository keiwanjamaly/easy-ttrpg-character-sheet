export class Skill {
    name: string = "";
    baseValue: number = 0;
    value: number = 0;
    checked: boolean = false;
    isOccupation: boolean = false;

    constructor(name: string = "", baseValue: number = 0) {
        this.name = name;
        this.baseValue = baseValue;
        this.value = baseValue; // Default current value to base
    }
}

// Common skills in CoC 7th Ed
export type SkillName =
    | "Accounting" | "Anthropology" | "Appraise" | "Archaeology" | "Art/Craft"
    | "Charm" | "Climb" | "Computer Use" | "Credit Rating" | "Cthulhu Mythos"
    | "Disguise" | "Dodge" | "Drive Auto" | "Electrical Repair" | "Fast Talk"
    | "Fighting (Brawl)" | "Firearms (Handgun)" | "Firearms (Rifle/Shotgun)"
    | "First Aid" | "History" | "Intimidate" | "Jump" | "Language (Own)"
    | "Language (Other)" | "Law" | "Library Use" | "Listen" | "Locksmith"
    | "Mechanical Repair" | "Medicine" | "Natural World" | "Navigate"
    | "Occult" | "Op. Hvy. Machine" | "Persuade" | "Pilot" | "Psychoanalysis"
    | "Psychology" | "Ride" | "Science" | "Sleight of Hand" | "Spot Hidden"
    | "Stealth" | "Survival" | "Swim" | "Throw" | "Track";

export type SkillsAction =
    | { type: 'ADD_SKILL'; name: string; baseValue: number }
    | { type: 'REMOVE_SKILL'; index: number }
    | { type: 'UPDATE_SKILL'; index: number; skill: Partial<Skill> };

export function skillsReducer(state: Skill[], action: SkillsAction): Skill[] {
    switch (action.type) {
        case 'ADD_SKILL':
            return [...state, new Skill(action.name, action.baseValue)];
        case 'REMOVE_SKILL':
            return state.filter((_, i) => i !== action.index);
        case 'UPDATE_SKILL':
            return state.map((skill, i) =>
                i === action.index ? { ...skill, ...action.skill } : skill
            );
        default:
            return state;
    }
}
