// Data Classes for Call of Cthulhu 7th Ed

import { InvestigatorInfo, type InvestigatorInfoAction, investigatorInfoReducer } from './investigator';
export { InvestigatorInfo, investigatorInfoReducer } from './investigator';
export type { InvestigatorInfoAction } from './investigator';

export class Characteristic {
  value: number = 0;
  // Derived values (half/fifth) can be calculated on the fly or added as getters if needed logic exists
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

export class GearAndCash {
  gear: string[] = [];
  spendingLevel: string = "";
  cash: string = "";
  assets: string = "";
}

export class CharacterSheet {
  id: string = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(); // Auto-generate ID
  info = new InvestigatorInfo();
  characteristics = new Characteristics();
  stats = new Stats();
  skills: Skill[] = [];
  combat = new Combat();
  weapons: Weapon[] = [];
  backstory = new Backstory();
  gearAndCash = new GearAndCash();
}

export type RootAction = InvestigatorInfoAction;

export function rootReducer(state: CharacterSheet, action: RootAction): CharacterSheet {
  return {
    ...state,
    info: investigatorInfoReducer(state.info, action),
  };
}
