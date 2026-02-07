import { useState, ChangeEvent } from 'react';
import './App.css';
import { CharacterSheet, InvestigatorInfo } from './types';
import { InvestigatorInfoSection } from './components/InvestigatorInfoSection';

function App() {
  // Create an instance of the CharacterSheet
  const [sheet, setSheet] = useState(() => new CharacterSheet());

  const handleInfoChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;

    setSheet(prev => {
      const nextSheet = Object.assign(new CharacterSheet(), prev);
      const nextInfo = Object.assign(new InvestigatorInfo(), prev.info);

      (nextInfo as any)[name] = type === 'number' ? parseInt(value) || 0 : value;

      nextSheet.info = nextInfo;
      return nextSheet;
    });
  };

  return (
    <div className="container my-4">
      <header className="mb-4 text-center">
        <h1 className="display-4">Call of Cthulhu</h1>
        <p className="lead">7th Edition Character Sheet</p>
      </header>

      <InvestigatorInfoSection info={sheet.info} onChange={handleInfoChange} />

    </div>
  );
}

export default App;

