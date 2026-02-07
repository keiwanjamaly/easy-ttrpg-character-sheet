export class Backstory {
    personalDescription: string = "";
    ideologyBeliefs: string = "";
    significantPeople: string = "";
    meaningfulLocations: string = "";
    treasuredPossessions: string = "";
    traits: string = "";
    injuriesScars: string = "";
    phobiasManias: string = "";
    arcaneTomesSpellsArtifacts: string = "";
    encountersWithStrangeEntities: string = "";
}

export type BackstoryAction =
    | { type: 'UPDATE_PERSONAL_DESCRIPTION'; value: string }
    | { type: 'UPDATE_IDEOLOGY_BELIEFS'; value: string }
    | { type: 'UPDATE_SIGNIFICANT_PEOPLE'; value: string }
    | { type: 'UPDATE_MEANINGFUL_LOCATIONS'; value: string }
    | { type: 'UPDATE_TREASURED_POSSESSIONS'; value: string }
    | { type: 'UPDATE_TRAITS'; value: string }
    | { type: 'UPDATE_INJURIES_SCARS'; value: string }
    | { type: 'UPDATE_PHOBIAS_MANIAS'; value: string }
    | { type: 'UPDATE_ARCANE_TOMES_SPELLS_ARTIFACTS'; value: string }
    | { type: 'UPDATE_ENCOUNTERS_WITH_STRANGE_ENTITIES'; value: string };

export function backstoryReducer(state: Backstory, action: BackstoryAction): Backstory {
    switch (action.type) {
        case 'UPDATE_PERSONAL_DESCRIPTION': return { ...state, personalDescription: action.value };
        case 'UPDATE_IDEOLOGY_BELIEFS': return { ...state, ideologyBeliefs: action.value };
        case 'UPDATE_SIGNIFICANT_PEOPLE': return { ...state, significantPeople: action.value };
        case 'UPDATE_MEANINGFUL_LOCATIONS': return { ...state, meaningfulLocations: action.value };
        case 'UPDATE_TREASURED_POSSESSIONS': return { ...state, treasuredPossessions: action.value };
        case 'UPDATE_TRAITS': return { ...state, traits: action.value };
        case 'UPDATE_INJURIES_SCARS': return { ...state, injuriesScars: action.value };
        case 'UPDATE_PHOBIAS_MANIAS': return { ...state, phobiasManias: action.value };
        case 'UPDATE_ARCANE_TOMES_SPELLS_ARTIFACTS': return { ...state, arcaneTomesSpellsArtifacts: action.value };
        case 'UPDATE_ENCOUNTERS_WITH_STRANGE_ENTITIES': return { ...state, encountersWithStrangeEntities: action.value };
        default: return state;
    }
}
