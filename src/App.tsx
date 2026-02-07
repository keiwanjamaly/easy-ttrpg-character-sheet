import { useStore } from './useStore';
import './App.css';
import { PersistenceTools } from './components/PersistenceTools';
import { InvestigatorInfoSection } from './components/InvestigatorInfoSection';
import { CharacteristicsSection } from './components/CharacteristicsSection';
import { StatsSection } from './components/StatsSection';
import { SkillsSection } from './components/SkillsSection';
import { CombatSection } from './components/CombatSection';
import { BackstorySection } from './components/BackstorySection';
import { GearSection } from './components/GearSection';

function App() {
  const { state, dispatch } = useStore();

  return (
    <div className="container my-4">
      <header className="mb-4 text-center">
        <h1 className="display-4">Call of Cthulhu</h1>
        <p className="lead">7th Edition Character Sheet</p>
        <PersistenceTools />
      </header>

      <InvestigatorInfoSection info={state.info} dispatch={dispatch} />
      <CharacteristicsSection characteristics={state.characteristics} dispatch={dispatch} />
      <StatsSection stats={state.stats} dispatch={dispatch} />
      <SkillsSection skills={state.skills} dispatch={dispatch} />
      <CombatSection combat={state.combat} weapons={state.weapons} dispatch={dispatch} />
      <BackstorySection backstory={state.backstory} dispatch={dispatch} />
      <GearSection gearAndCash={state.gearAndCash} dispatch={dispatch} />

    </div>
  );

}

export default App;

