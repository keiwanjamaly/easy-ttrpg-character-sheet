import type { Dispatch } from 'react';
import { Stats } from '../types';
import type { RootAction } from '../types';

interface StatsSectionProps {
    stats: Stats;
    dispatch: Dispatch<RootAction>;
}

export function StatsSection({ stats, dispatch }: StatsSectionProps) {
    return (
        <div className="card mb-4 shadow-sm">
            <div className="card-header bg-dark text-white">
                <h2 className="h5 mb-0">Statistics</h2>
            </div>
            <div className="card-body">
                <div className="row g-3">
                    {/* Hit Points */}
                    <div className="col-md-4">
                        <h4 className="h6">Hit Points</h4>
                        <div className="row">
                            <div className="col-6">
                                <label className="form-label">Current</label>
                                <input type="number" className="form-control" value={stats.hitPoints.current} onChange={(e) => dispatch({ type: 'UPDATE_HP_CURRENT', value: parseInt(e.target.value) || 0 })} />
                            </div>
                            <div className="col-6">
                                <label className="form-label">Max</label>
                                <input type="number" className="form-control" value={stats.hitPoints.max} onChange={(e) => dispatch({ type: 'UPDATE_HP_MAX', value: parseInt(e.target.value) || 0 })} />
                            </div>
                        </div>
                    </div>

                    {/* Magic Points */}
                    <div className="col-md-4">
                        <h4 className="h6">Magic Points</h4>
                        <div className="row">
                            <div className="col-6">
                                <label className="form-label">Current</label>
                                <input type="number" className="form-control" value={stats.magicPoints.current} onChange={(e) => dispatch({ type: 'UPDATE_MP_CURRENT', value: parseInt(e.target.value) || 0 })} />
                            </div>
                            <div className="col-6">
                                <label className="form-label">Max</label>
                                <input type="number" className="form-control" value={stats.magicPoints.max} onChange={(e) => dispatch({ type: 'UPDATE_MP_MAX', value: parseInt(e.target.value) || 0 })} />
                            </div>
                        </div>
                    </div>

                    {/* Luck */}
                    <div className="col-md-4">
                        <label className="form-label fw-bold">Luck</label>
                        <input type="number" className="form-control" value={stats.luck} onChange={(e) => dispatch({ type: 'UPDATE_LUCK', value: parseInt(e.target.value) || 0 })} />
                    </div>

                    <div className="col-12"><hr /></div>

                    {/* Sanity */}
                    <div className="col-12">
                        <h4 className="h6">Sanity</h4>
                        <div className="row g-3">
                            <div className="col-md-3">
                                <label className="form-label">Current</label>
                                <input type="number" className="form-control" value={stats.sanity.current} onChange={(e) => dispatch({ type: 'UPDATE_SANITY_CURRENT', value: parseInt(e.target.value) || 0 })} />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label">Max</label>
                                <input type="number" className="form-control" value={stats.sanity.max} onChange={(e) => dispatch({ type: 'UPDATE_SANITY_MAX', value: parseInt(e.target.value) || 0 })} />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label">Start</label>
                                <input type="number" className="form-control" value={stats.sanity.start} onChange={(e) => dispatch({ type: 'UPDATE_SANITY_START', value: parseInt(e.target.value) || 0 })} />
                            </div>
                            <div className="col-md-3 d-flex align-items-center pt-4">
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
                    </div>
                </div>
            </div>
        </div>
    );
}
