import type { Dispatch } from 'react';
import { Skill } from '../types';
import type { RootAction } from '../types';

interface SkillsSectionProps {
    skills: Skill[];
    dispatch: Dispatch<RootAction>;
}

export function SkillsSection({ skills, dispatch }: SkillsSectionProps) {
    const addSkill = () => {
        dispatch({ type: 'ADD_SKILL', name: 'New Skill', baseValue: 0 });
    };

    return (
        <div className="card mb-4 shadow-sm">
            <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
                <h2 className="h5 mb-0">Skills</h2>
                <button className="btn btn-sm btn-light" onClick={addSkill}>Add Skill</button>
            </div>
            <div className="card-body">
                <div className="table-responsive">
                    <table className="table table-sm">
                        <thead>
                            <tr>
                                <th style={{ width: '5%' }}>Chk</th>
                                <th style={{ width: '40%' }}>Name</th>
                                <th style={{ width: '15%' }}>Value</th>
                                <th style={{ width: '15%' }}>Base</th>
                                <th style={{ width: '15%' }}>Occ.</th>
                                <th style={{ width: '10%' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {skills.map((skill, index) => (
                                <tr key={index}>
                                    <td>
                                        <input
                                            type="checkbox"
                                            className="form-check-input"
                                            checked={skill.checked}
                                            onChange={(e) => dispatch({ type: 'UPDATE_SKILL', index, skill: { checked: e.target.checked } })}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            className="form-control form-control-sm"
                                            value={skill.name}
                                            onChange={(e) => dispatch({ type: 'UPDATE_SKILL', index, skill: { name: e.target.value } })}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="number"
                                            className="form-control form-control-sm"
                                            value={skill.value}
                                            onChange={(e) => dispatch({ type: 'UPDATE_SKILL', index, skill: { value: parseInt(e.target.value) || 0 } })}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="number"
                                            className="form-control form-control-sm"
                                            value={skill.baseValue}
                                            onChange={(e) => dispatch({ type: 'UPDATE_SKILL', index, skill: { baseValue: parseInt(e.target.value) || 0 } })}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="checkbox"
                                            className="form-check-input"
                                            checked={skill.isOccupation}
                                            onChange={(e) => dispatch({ type: 'UPDATE_SKILL', index, skill: { isOccupation: e.target.checked } })}
                                        />
                                    </td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => dispatch({ type: 'REMOVE_SKILL', index })}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {skills.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="text-center text-muted">No skills skills added yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
