export class InvestigatorInfo {
    name: string = "";
    playerName: string = "";
    occupation: string = "";
    age: number = 20;
    sex: string = "";
    residence: string = "";
    birthplace: string = "";
    portraitUrl?: string; // Optional field remains undefined by default
}

export type InvestigatorInfoAction =
    | { type: 'UPDATE_NAME'; value: string }
    | { type: 'UPDATE_PLAYER_NAME'; value: string }
    | { type: 'UPDATE_OCCUPATION'; value: string }
    | { type: 'UPDATE_AGE'; value: number }
    | { type: 'UPDATE_SEX'; value: string }
    | { type: 'UPDATE_RESIDENCE'; value: string }
    | { type: 'UPDATE_BIRTHPLACE'; value: string }
    | { type: 'UPDATE_PORTRAIT'; value?: string };

export function investigatorInfoReducer(state: InvestigatorInfo, action: InvestigatorInfoAction): InvestigatorInfo {
    switch (action.type) {
        case 'UPDATE_NAME':
            return { ...state, name: action.value };
        case 'UPDATE_PLAYER_NAME':
            return { ...state, playerName: action.value };
        case 'UPDATE_OCCUPATION':
            return { ...state, occupation: action.value };
        case 'UPDATE_AGE':
            return { ...state, age: action.value };
        case 'UPDATE_SEX':
            return { ...state, sex: action.value };
        case 'UPDATE_RESIDENCE':
            return { ...state, residence: action.value };
        case 'UPDATE_BIRTHPLACE':
            return { ...state, birthplace: action.value };
        case 'UPDATE_PORTRAIT':
            return { ...state, portraitUrl: action.value };
        default:
            return state;
    }
}