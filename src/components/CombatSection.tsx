import type { Dispatch } from 'react';
import { Combat, Weapon } from '../types';
import type { RootAction } from '../types';

interface CombatSectionProps {
    combat: Combat;
    weapons: Weapon[];
    dispatch: Dispatch<RootAction>;
}

export function CombatSection({ combat, weapons, dispatch }: CombatSectionProps) {
    const addWeapon = () => {
        const w = new Weapon();
        w.name = "New Weapon";
        dispatch({ type: 'ADD_WEAPON', weapon: w });
    };

    return (
        <div className="card mb-4 shadow-sm">
            <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
                <h2 className="h5 mb-0">Combat</h2>
                <button className="btn btn-sm btn-light" onClick={addWeapon}>Add Weapon</button>
            </div>
            <div className="card-body">
                <div className="row g-3 mb-4">
                    <div className="col-md-4">
                        <label className="form-label">Damage Bonus</label>
                        <input
                            type="text"
                            className="form-control"
                            value={combat.damageBonus}
                            onChange={(e) => dispatch({ type: 'UPDATE_COMBAT_DAMAGE_BONUS', value: e.target.value })}
                        />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Build</label>
                        <input
                            type="number"
                            className="form-control"
                            value={combat.build}
                            onChange={(e) => dispatch({ type: 'UPDATE_COMBAT_BUILD', value: parseInt(e.target.value) || 0 })}
                        />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Dodge</label>
                        <input
                            type="number"
                            className="form-control"
                            value={combat.dodge}
                            onChange={(e) => dispatch({ type: 'UPDATE_COMBAT_DODGE', value: parseInt(e.target.value) || 0 })}
                        />
                    </div>
                </div>

                <h4 className="h6">Weapons</h4>
                <div className="table-responsive">
                    <table className="table table-sm">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Skill</th>
                                <th>Damage</th>
                                <th>Range</th>
                                <th>Attacks</th>
                                <th>Ammo</th>
                                <th>Malf</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {weapons.map((w, index) => (
                                <tr key={index}>
                                    <td>
                                        <input type="text" className="form-control form-control-sm" value={w.name} onChange={(e) => dispatch({ type: 'UPDATE_WEAPON', index, weapon: { name: e.target.value } })} />
                                    </td>
                                    <td>
                                        <input type="text" className="form-control form-control-sm" value={w.skillName} onChange={(e) => dispatch({ type: 'UPDATE_WEAPON', index, weapon: { skillName: e.target.value } })} />
                                    </td>
                                    <td>
                                        <input type="text" className="form-control form-control-sm" value={w.damage} onChange={(e) => dispatch({ type: 'UPDATE_WEAPON', index, weapon: { damage: e.target.value } })} />
                                    </td>
                                    <td>
                                        <input type="text" className="form-control form-control-sm" value={w.range || ''} onChange={(e) => dispatch({ type: 'UPDATE_WEAPON', index, weapon: { range: e.target.value } })} />
                                    </td>
                                    <td>
                                        <input type="number" className="form-control form-control-sm" value={w.attacksPerRound} onChange={(e) => dispatch({ type: 'UPDATE_WEAPON', index, weapon: { attacksPerRound: parseInt(e.target.value) || 1 } })} />
                                    </td>
                                    <td>
                                        <input type="number" className="form-control form-control-sm" value={w.ammo} onChange={(e) => dispatch({ type: 'UPDATE_WEAPON', index, weapon: { ammo: parseInt(e.target.value) || 0 } })} />
                                    </td>
                                    <td>
                                        <input type="number" className="form-control form-control-sm" value={w.malfunction} onChange={(e) => dispatch({ type: 'UPDATE_WEAPON', index, weapon: { malfunction: parseInt(e.target.value) || 100 } })} />
                                    </td>
                                    <td>
                                        <button className="btn btn-sm btn-outline-danger" onClick={() => dispatch({ type: 'REMOVE_WEAPON', index })}>&times;</button>
                                    </td>
                                </tr>
                            ))}
                            {weapons.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="text-center text-muted">No weapons added yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
