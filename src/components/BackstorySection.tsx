import type { Dispatch } from 'react';
import { Backstory } from '../types';
import type { RootAction } from '../types';

interface BackstorySectionProps {
    backstory: Backstory;
    dispatch: Dispatch<RootAction>;
}

export function BackstorySection({ backstory, dispatch }: BackstorySectionProps) {
    const renderField = (
        label: string,
        value: string,
        actionType: any // Type this correctly if possible or cast
    ) => (
        <div className="col-12 col-md-6">
            <label className="form-label fw-bold">{label}</label>
            <textarea
                className="form-control"
                rows={3}
                value={value}
                onChange={(e) => dispatch({ type: actionType, value: e.target.value })}
            />
        </div>
    );

    return (
        <div className="card mb-4 shadow-sm">
            <div className="card-header bg-dark text-white">
                <h2 className="h5 mb-0">Backstory</h2>
            </div>
            <div className="card-body">
                <div className="row g-3">
                    {renderField("Personal Description", backstory.personalDescription, 'UPDATE_PERSONAL_DESCRIPTION')}
                    {renderField("Ideology/Beliefs", backstory.ideologyBeliefs, 'UPDATE_IDEOLOGY_BELIEFS')}
                    {renderField("Significant People", backstory.significantPeople, 'UPDATE_SIGNIFICANT_PEOPLE')}
                    {renderField("Meaningful Locations", backstory.meaningfulLocations, 'UPDATE_MEANINGFUL_LOCATIONS')}
                    {renderField("Treasured Possessions", backstory.treasuredPossessions, 'UPDATE_TREASURED_POSSESSIONS')}
                    {renderField("Traits", backstory.traits, 'UPDATE_TRAITS')}
                    {renderField("Injuries & Scars", backstory.injuriesScars, 'UPDATE_INJURIES_SCARS')}
                    {renderField("Phobias & Manias", backstory.phobiasManias, 'UPDATE_PHOBIAS_MANIAS')}
                    {renderField("Arcane Tomes, Spells & Artifacts", backstory.arcaneTomesSpellsArtifacts, 'UPDATE_ARCANE_TOMES_SPELLS_ARTIFACTS')}
                    {renderField("Encounters with Strange Entities", backstory.encountersWithStrangeEntities, 'UPDATE_ENCOUNTERS_WITH_STRANGE_ENTITIES')}
                </div>
            </div>
        </div>
    );
}
