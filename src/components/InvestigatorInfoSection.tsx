import type { Dispatch } from 'react';
import { InvestigatorInfo } from '../types';
import type { RootAction } from '../types';

interface InvestigatorInfoSectionProps {
    info: InvestigatorInfo;
    dispatch: Dispatch<RootAction>;
}

export function InvestigatorInfoSection({ info, dispatch }: InvestigatorInfoSectionProps) {

    return (
        <div className="card mb-4 shadow-sm">
            <div className="card-header bg-dark text-white">
                <h2 className="h5 mb-0">Investigator Info</h2>
            </div>
            <div className="card-body">
                <div className="row g-3">
                    <div className="col-md-6 col-lg-4">
                        <label htmlFor="name" className="form-label fw-bold">Name</label>
                        <input
                            type="text"
                            className="form-control"
                            id="name"
                            name="name"
                            value={info.name}
                            onChange={(e) => dispatch({ type: 'UPDATE_NAME', value: e.target.value })}
                            placeholder="Investigator Name"
                        />
                    </div>
                    <div className="col-md-6 col-lg-4">
                        <label htmlFor="playerName" className="form-label fw-bold">Player</label>
                        <input
                            type="text"
                            className="form-control"
                            id="playerName"
                            name="playerName"
                            value={info.playerName}
                            onChange={(e) => dispatch({ type: 'UPDATE_PLAYER_NAME', value: e.target.value })}
                            placeholder="Player Name"
                        />
                    </div>
                    <div className="col-md-6 col-lg-4">
                        <label htmlFor="occupation" className="form-label fw-bold">Occupation</label>
                        <input
                            type="text"
                            className="form-control"
                            id="occupation"
                            name="occupation"
                            value={info.occupation}
                            onChange={(e) => dispatch({ type: 'UPDATE_OCCUPATION', value: e.target.value })}
                            placeholder="Occupation"
                        />
                    </div>
                    <div className="col-md-4 col-lg-2">
                        <label htmlFor="age" className="form-label fw-bold">Age</label>
                        <input
                            type="number"
                            className="form-control"
                            id="age"
                            name="age"
                            value={info.age}
                            onChange={(e) => dispatch({ type: 'UPDATE_AGE', value: parseInt(e.target.value) || 0 })}
                        />
                    </div>
                    <div className="col-md-4 col-lg-3">
                        <label htmlFor="sex" className="form-label fw-bold">Sex</label>
                        <input
                            type="text"
                            className="form-control"
                            id="sex"
                            name="sex"
                            value={info.sex}
                            onChange={(e) => dispatch({ type: 'UPDATE_SEX', value: e.target.value })}
                            placeholder="Sex"
                        />
                    </div>
                    <div className="col-md-6 col-lg-3">
                        <label htmlFor="residence" className="form-label fw-bold">Residence</label>
                        <input
                            type="text"
                            className="form-control"
                            id="residence"
                            name="residence"
                            value={info.residence}
                            onChange={(e) => dispatch({ type: 'UPDATE_RESIDENCE', value: e.target.value })}
                            placeholder="Residence"
                        />
                    </div>
                    <div className="col-md-6 col-lg-4">
                        <label htmlFor="birthplace" className="form-label fw-bold">Birthplace</label>
                        <input
                            type="text"
                            className="form-control"
                            id="birthplace"
                            name="birthplace"
                            value={info.birthplace}
                            onChange={(e) => dispatch({ type: 'UPDATE_BIRTHPLACE', value: e.target.value })}
                            placeholder="Birthplace"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
