import { useState, type Dispatch } from 'react';
import { Stats } from '../types';
import type { RootAction } from '../types';

import { NumberGrid } from './NumberGrid';

interface StatsSectionProps {
    stats: Stats;
    dispatch: Dispatch<RootAction>;
}

export function StatsSection({ stats, dispatch }: StatsSectionProps) {
    const [isEditing, setIsEditing] = useState(stats.hitPoints.max === 0);

    return (
        <div className="card mb-4 shadow-sm">
            <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
                <h2 className="h5 mb-0">Statistics</h2>
                <button
                    className={`btn btn-sm ${isEditing ? 'btn-success' : 'btn-outline-light'}`}
                    onClick={() => setIsEditing(!isEditing)}
                >
                    {isEditing ? 'Done' : 'Edit'}
                </button>
            </div>
            <div className="card-body">
                <div className="row g-3">
                    {/* Hit Points */}
                    <div className="col-md-6">
                        <h4 className="h6">Hit Points</h4>
                        {isEditing && (
                            <div className="row">
                                <div className="col-6">
                                    <label className="form-label">Max</label>
                                    <input type="number" className="form-control" value={stats.hitPoints.max} onChange={(e) => dispatch({ type: 'UPDATE_HP_MAX', value: parseInt(e.target.value) || 0 })} />
                                </div>
                            </div>
                        )}
                        <div className="mt-2">
                            <NumberGrid
                                value={stats.hitPoints.current}
                                max={stats.hitPoints.max}
                                onChange={(val) => dispatch({ type: 'UPDATE_HP_CURRENT', value: val })}
                            />
                        </div>
                    </div>

                    {/* Magic Points */}
                    <div className="col-md-6">
                        <h4 className="h6">Magic Points</h4>
                        {isEditing && (
                            <div className="row">
                                <div className="col-6">
                                    <label className="form-label">Max</label>
                                    <input type="number" className="form-control" value={stats.magicPoints.max} onChange={(e) => dispatch({ type: 'UPDATE_MP_MAX', value: parseInt(e.target.value) || 0 })} />
                                </div>
                            </div>
                        )}
                        <div className="mt-2">
                            <NumberGrid
                                value={stats.magicPoints.current}
                                max={stats.magicPoints.max}
                                onChange={(val) => dispatch({ type: 'UPDATE_MP_CURRENT', value: val })}
                            />
                        </div>
                    </div>

                    <div className="col-12"><hr /></div>

                    {/* Luck */}
                    <div className="col-md-6">
                        <h4 className="h6">Luck</h4>
                        <div className="mt-2">
                            <NumberGrid
                                value={stats.luck}
                                max={99}
                                onChange={(val) => dispatch({ type: 'UPDATE_LUCK', value: val })}
                            />
                        </div>
                    </div>

                    {/* Sanity */}
                    <div className="col-md-6">
                        <h4 className="h6">Sanity</h4>
                        <div className="row g-3">
                            {isEditing && (
                                <>
                                    <div className="col-6">
                                        <label className="form-label">Max</label>
                                        <input type="number" className="form-control" value={stats.sanity.max} onChange={(e) => dispatch({ type: 'UPDATE_SANITY_MAX', value: parseInt(e.target.value) || 0 })} />
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label">Start</label>
                                        <input type="number" className="form-control" value={stats.sanity.start} onChange={(e) => dispatch({ type: 'UPDATE_SANITY_START', value: parseInt(e.target.value) || 0 })} />
                                    </div>
                                </>
                            )}
                            <div className={`col-12 d-flex align-items-center ${isEditing ? 'pt-2' : ''}`}>
                                <div className="form-check me-3">
                                    <input className="form-check-input" type="checkbox" checked={stats.sanity.tempInsane} onChange={(e) => dispatch({ type: 'UPDATE_SANITY_TEMP_INSANE', value: e.target.checked })} />
                                    <label className="form-check-label">Temp Insane</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" checked={stats.sanity.indefInsane} onChange={(e) => dispatch({ type: 'UPDATE_SANITY_INDEF_INSANE', value: e.target.checked })} />
                                    <label className="form-check-label">Indef Insane</label>
                                </div>
                            </div>
                        </div>
                        <div className="mt-3" style={{ maxWidth: '325px' }}>
                            <NumberGrid
                                label="Current Sanity Tracker"
                                value={stats.sanity.current}
                                max={99}
                                highlightValue={stats.sanity.start}
                                onChange={(val) => dispatch({ type: 'UPDATE_SANITY_CURRENT', value: val })}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
