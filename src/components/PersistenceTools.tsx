import { useState } from 'react';
import { useStore } from '../useStore';
import { compress, decompress } from '../utils/compression';

export const PersistenceTools = () => {
    const { state, dispatch } = useStore();
    const [isOpen, setIsOpen] = useState(false);
    const [dataString, setDataString] = useState('');
    const [mode, setMode] = useState<'import' | 'export'>('export');
    const [useBase64, setUseBase64] = useState(false);
    const [error, setError] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    const handleExport = async () => {
        setIsProcessing(true);
        try {
            const format = useBase64 ? 'base64' : 'base32768';
            const compressed = await compress(state, format);
            setDataString(compressed);
            setMode('export');
            setIsOpen(true);
            setError('');
        } catch (e) {
            console.error("Export failed:", e);
            // Fallback warning
            alert("Failed to compress data. See console.");
        } finally {
            setIsProcessing(false);
        }
    };

    const openImport = () => {
        setDataString('');
        setMode('import');
        setIsOpen(true);
        setError('');
    };

    const handleImport = async () => {
        if (!dataString) return;
        setIsProcessing(true);
        setError('');

        try {
            const parsed = await decompress(dataString.trim());

            // Basic validation
            if (!parsed.info || !parsed.characteristics) {
                throw new Error('Data does not look like a valid character sheet');
            }

            dispatch({ type: 'IMPORT_DATA', payload: parsed });
            setIsOpen(false);
        } catch (e) {
            console.error(e);
            setError('Failed to import. Ensure the string is correct.');
        } finally {
            setIsProcessing(false);
        }
    };

    const handleReset = () => {
        if (window.confirm("Are you sure you want to reset the character sheet? This cannot be undone.")) {
            dispatch({ type: 'RESET_DATA' });
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(dataString);
    };

    return (
        <>
            <div className="d-flex justify-content-center gap-2 mb-3">
                <div className="btn-group">
                    <button className="btn btn-outline-primary" onClick={handleExport} disabled={isProcessing}>
                        {isProcessing && mode === 'export' ? 'Exporting...' : 'Export Character'}
                    </button>
                    <button type="button" className="btn btn-outline-primary dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" aria-expanded="false" disabled={isProcessing}>
                        <span className="visually-hidden">Toggle Dropdown</span>
                    </button>
                    <ul className="dropdown-menu">
                        <li><a className="dropdown-item" href="#" onClick={(e) => { e.preventDefault(); setUseBase64(false); handleExport(); }}>As Compact (Recommended)</a></li>
                        <li><a className="dropdown-item" href="#" onClick={(e) => { e.preventDefault(); setUseBase64(true); handleExport(); }}>As Base64 (Compatible)</a></li>
                    </ul>
                </div>

                <button className="btn btn-outline-secondary" onClick={openImport} disabled={isProcessing}>
                    Import Character
                </button>
                <button className="btn btn-outline-danger" onClick={handleReset}>
                    Reset Sheet
                </button>
            </div>

            {isOpen && (
                <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {mode === 'export' ? 'Export Character' : 'Import Character'}
                                </h5>
                                <button type="button" className="btn-close" onClick={() => setIsOpen(false)} aria-label="Close"></button>
                            </div>
                            <div className="modal-body">
                                {mode === 'export' ? (
                                    <>
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <p className="mb-0">Copy this text to save your character data:</p>
                                            <div className="form-check form-switch" title="Toggle between High Efficiency (Base32768) and standard Base64">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    id="formatSwitch"
                                                    checked={useBase64}
                                                    onChange={async (e) => {
                                                        const useB64 = e.target.checked;
                                                        setUseBase64(useB64);
                                                        setIsProcessing(true);
                                                        const format = useB64 ? 'base64' : 'base32768';
                                                        try {
                                                            const result = await compress(state, format);
                                                            setDataString(result);
                                                        } catch (err) {
                                                            console.error(err);
                                                        } finally {
                                                            setIsProcessing(false);
                                                        }
                                                    }}
                                                />
                                                <label className="form-check-label" htmlFor="formatSwitch">
                                                    {useBase64 ? 'Base64' : 'Compact'}
                                                </label>
                                            </div>
                                        </div>
                                        <textarea
                                            className="form-control mb-2"
                                            rows={6}
                                            readOnly
                                            value={dataString}
                                            onClick={(e) => (e.target as HTMLTextAreaElement).select()}
                                        />
                                        <button className="btn btn-success w-100" onClick={copyToClipboard}>
                                            Copy to Clipboard
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <div className="mb-3">
                                            <label className="form-label">Paste character data string:</label>
                                            <textarea
                                                className="form-control"
                                                rows={6}
                                                value={dataString}
                                                onChange={(e) => setDataString(e.target.value)}
                                                placeholder="Paste compressed string here..."
                                                disabled={isProcessing}
                                            />
                                        </div>
                                        {error && <div className="alert alert-danger">{error}</div>}
                                        <button className="btn btn-primary w-100" onClick={handleImport} disabled={isProcessing}>
                                            {isProcessing ? 'Importing...' : 'Load Character'}
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
