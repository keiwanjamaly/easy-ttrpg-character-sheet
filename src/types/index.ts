// Data Classes for Call of Cthulhu 7th Ed

import { InvestigatorInfo, type InvestigatorInfoAction, investigatorInfoReducer } from './investigator';
export { InvestigatorInfo, investigatorInfoReducer } from './investigator';
export type { InvestigatorInfoAction } from './investigator';

import { Characteristics, type CharacteristicsAction, characteristicsReducer } from './characteristics';
export { Characteristic, Characteristics, characteristicReducer, characteristicsReducer } from './characteristics';
export type { CharacteristicAction, CharacteristicName, CharacteristicsAction } from './characteristics';

import { Stats, type StatsAction, statsReducer } from './stats';
export * from './stats';

import { Skill, type SkillsAction, skillsReducer, createDefaultSkills } from './skills';
export * from './skills';

import { Combat, Weapon, type CombatAction, type WeaponsAction, combatReducer, weaponsReducer } from './combat';
export * from './combat';

import { Backstory, type BackstoryAction, backstoryReducer } from './backstory';
export * from './backstory';

import { GearAndCash, type GearAndCashAction, gearAndCashReducer } from './gear';
export * from './gear';

export class CharacterSheet {
  id: string = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(); // Auto-generate ID
  info = new InvestigatorInfo();
  characteristics = new Characteristics();
  stats = new Stats();
  skills: Skill[] = createDefaultSkills();
  combat = new Combat();
  weapons: Weapon[] = [];
  backstory = new Backstory();
  gearAndCash = new GearAndCash();
}

export type RootAction =
  | { type: 'IMPORT_DATA', payload: CharacterSheet }
  | { type: 'RESET_DATA' }
  | InvestigatorInfoAction
  | CharacteristicsAction
  | StatsAction
  | SkillsAction
  | CombatAction
  | WeaponsAction
  | BackstoryAction
  | GearAndCashAction;

export function rootReducer(state: CharacterSheet, action: RootAction): CharacterSheet {
  if (action.type === 'IMPORT_DATA') {
    return action.payload;
  }
  if (action.type === 'RESET_DATA') {
    return new CharacterSheet();
  }
  return {
    ...state,
    info: investigatorInfoReducer(state.info, action as InvestigatorInfoAction),
    characteristics: characteristicsReducer(state.characteristics, action as CharacteristicsAction),
    stats: statsReducer(state.stats, action as StatsAction),
    skills: skillsReducer(state.skills, action as SkillsAction),
    combat: combatReducer(state.combat, action as CombatAction),
    weapons: weaponsReducer(state.weapons, action as WeaponsAction),
    backstory: backstoryReducer(state.backstory, action as BackstoryAction),
    gearAndCash: gearAndCashReducer(state.gearAndCash, action as GearAndCashAction),
  };
}
