import type { Dispatch } from 'react';
import { GearAndCash } from '../types';
import type { RootAction } from '../types';

interface GearSectionProps {
    gearAndCash: GearAndCash;
    dispatch: Dispatch<RootAction>;
}

export function GearSection({ gearAndCash, dispatch }: GearSectionProps) {
    const addGear = () => dispatch({ type: 'ADD_GEAR_ITEM', value: '' });

    return (
        <div className="card mb-4 shadow-sm">
            <div className="card-header bg-dark text-white">
                <h2 className="h5 mb-0">Gear & Cash</h2>
            </div>
            <div className="card-body">
                <div className="row g-3">
                    <div className="col-md-4">
                        <label className="form-label">Spending Level</label>
                        <input className="form-control" value={gearAndCash.spendingLevel} onChange={(e) => dispatch({ type: 'UPDATE_SPENDING_LEVEL', value: e.target.value })} />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Cash</label>
                        <input className="form-control" value={gearAndCash.cash} onChange={(e) => dispatch({ type: 'UPDATE_CASH', value: e.target.value })} />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Assets</label>
                        <input className="form-control" value={gearAndCash.assets} onChange={(e) => dispatch({ type: 'UPDATE_ASSETS', value: e.target.value })} />
                    </div>
                </div>

                <hr />

                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h4 className="h6 mb-0">Gear</h4>
                    <button className="btn btn-sm btn-outline-secondary" onClick={addGear}>Add Item</button>
                </div>


                <div className="row g-2">
                    {gearAndCash.gear.map((item, index) => (
                        <div key={index} className="col-12 col-md-6 d-flex">
                            <input
                                className="form-control me-2"
                                value={item}
                                onChange={(e) => dispatch({ type: 'UPDATE_GEAR_ITEM', index, value: e.target.value })}
                                placeholder="Item description"
                            />
                            <button className="btn btn-outline-danger" onClick={() => dispatch({ type: 'REMOVE_GEAR_ITEM', index })}>&times;</button>
                        </div>
                    ))}
                    {gearAndCash.gear.length === 0 && <p className="text-muted fst-italic">No gear items added.</p>}
                </div>
            </div>
        </div>
    );
}
