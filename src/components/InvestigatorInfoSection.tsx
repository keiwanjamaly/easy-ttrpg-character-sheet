import { ChangeEvent } from 'react';
import { InvestigatorInfo } from '../types';

interface InvestigatorInfoSectionProps {
    info: InvestigatorInfo;
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

export function InvestigatorInfoSection({ info, onChange }: InvestigatorInfoSectionProps) {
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
                            onChange={onChange}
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
                            onChange={onChange}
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
                            onChange={onChange}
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
                            onChange={onChange}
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
                            onChange={onChange}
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
                            onChange={onChange}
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
                            onChange={onChange}
                            placeholder="Birthplace"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
