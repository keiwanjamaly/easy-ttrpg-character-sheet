import { useStore } from './useStore';
import './App.css';
import { InvestigatorInfoSection } from './components/InvestigatorInfoSection';
import { CharacteristicsSection } from './components/CharacteristicsSection';

function App() {
  const { state, dispatch } = useStore();

  return (
    <div className="container my-4">
      <header className="mb-4 text-center">
        <h1 className="display-4">Call of Cthulhu</h1>
        <p className="lead">7th Edition Character Sheet</p>
      </header>

      <InvestigatorInfoSection info={state.info} dispatch={dispatch} />
      <CharacteristicsSection characteristics={state.characteristics} dispatch={dispatch} />

    </div>
  );
}

export default App;

