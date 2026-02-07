import { type Dispatch, useEffect, useRef } from 'react';
import { Tooltip } from 'bootstrap';
import { Characteristics } from '../types';
import type { RootAction } from '../types';

interface CharacteristicsSectionProps {
    characteristics: Characteristics;
    dispatch: Dispatch<RootAction>;
}

export function CharacteristicsSection({ characteristics, dispatch }: CharacteristicsSectionProps) {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (sectionRef.current) {
            const tooltipTriggerList = Array.from(sectionRef.current.querySelectorAll('[data-bs-toggle="tooltip"]'));
            const tooltipList = tooltipTriggerList.map(item => new Tooltip(item));

            return () => {
                tooltipList.forEach(t => t.dispose());
            };
        }
    }, []);

    return (
        <div ref={sectionRef} className="card mb-4 shadow-sm">
            <div className="card-header bg-dark text-white">
                <h2 className="h5 mb-0">Characteristics</h2>
            </div>
            <div className="card-body">
                <div className="row g-3">
                    <div className="col-6 col-md-4 col-lg-3">
                        <label
                            htmlFor="str"
                            className="form-label fw-bold"
                            data-bs-toggle="tooltip"
                            title="Strength"
                        >
                            STR
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="str"
                            name="str"
                            value={characteristics.STR.value}
                            onChange={(e) => dispatch({ type: 'UPDATE_STR', value: parseInt(e.target.value) || 0 })}
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <label
                            htmlFor="con"
                            className="form-label fw-bold"
                            data-bs-toggle="tooltip"
                            title="Constitution"
                        >
                            CON
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="con"
                            name="con"
                            value={characteristics.CON.value}
                            onChange={(e) => dispatch({ type: 'UPDATE_CON', value: parseInt(e.target.value) || 0 })}
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <label
                            htmlFor="siz"
                            className="form-label fw-bold"
                            data-bs-toggle="tooltip"
                            title="Size"
                        >
                            SIZ
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="siz"
                            name="siz"
                            value={characteristics.SIZ.value}
                            onChange={(e) => dispatch({ type: 'UPDATE_SIZ', value: parseInt(e.target.value) || 0 })}
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <label
                            htmlFor="dex"
                            className="form-label fw-bold"
                            data-bs-toggle="tooltip"
                            title="Dexterity"
                        >
                            DEX
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="dex"
                            name="dex"
                            value={characteristics.DEX.value}
                            onChange={(e) => dispatch({ type: 'UPDATE_DEX', value: parseInt(e.target.value) || 0 })}
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <label
                            htmlFor="app"
                            className="form-label fw-bold"
                            data-bs-toggle="tooltip"
                            title="Appearance"
                        >
                            APP
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="app"
                            name="app"
                            value={characteristics.APP.value}
                            onChange={(e) => dispatch({ type: 'UPDATE_APP', value: parseInt(e.target.value) || 0 })}
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <label
                            htmlFor="int"
                            className="form-label fw-bold"
                            data-bs-toggle="tooltip"
                            title="Intelligence"
                        >
                            INT
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="int"
                            name="int"
                            value={characteristics.INT.value}
                            onChange={(e) => dispatch({ type: 'UPDATE_INT', value: parseInt(e.target.value) || 0 })}
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <label
                            htmlFor="pow"
                            className="form-label fw-bold"
                            data-bs-toggle="tooltip"
                            title="Power"
                        >
                            POW
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="pow"
                            name="pow"
                            value={characteristics.POW.value}
                            onChange={(e) => dispatch({ type: 'UPDATE_POW', value: parseInt(e.target.value) || 0 })}
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <label
                            htmlFor="edu"
                            className="form-label fw-bold"
                            data-bs-toggle="tooltip"
                            title="Education"
                        >
                            EDU
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="edu"
                            name="edu"
                            value={characteristics.EDU.value}
                            onChange={(e) => dispatch({ type: 'UPDATE_EDU', value: parseInt(e.target.value) || 0 })}
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <label
                            htmlFor="mov"
                            className="form-label fw-bold"
                            data-bs-toggle="tooltip"
                            title="Movement Rate"
                        >
                            MOV
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="mov"
                            name="mov"
                            value={characteristics.MOV}
                            onChange={(e) => dispatch({ type: 'UPDATE_MOV', value: parseInt(e.target.value) || 0 })}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
