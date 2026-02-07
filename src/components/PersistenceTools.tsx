import { useState } from 'react';
import LZString from 'lz-string';
import { useStore } from '../useStore';

export const PersistenceTools = () => {
    const { state, dispatch } = useStore();
    const [isOpen, setIsOpen] = useState(false);
    const [dataString, setDataString] = useState('');
    const [mode, setMode] = useState<'import' | 'export'>('export');
    const [error, setError] = useState('');

    const handleExport = () => {
        const json = JSON.stringify(state);
        const compressed = LZString.compressToEncodedURIComponent(json);
        setDataString(compressed);
        setMode('export');
        setIsOpen(true);
        setError('');
    };

    const openImport = () => {
        setDataString('');
        setMode('import');
        setIsOpen(true);
        setError('');
    };

    const handleImport = () => {
        try {
            if (!dataString) return;

            const decompressed = LZString.decompressFromEncodedURIComponent(dataString.trim());
            if (!decompressed) {
                throw new Error('Invalid data string (decompression failed)');
            }

            const parsed = JSON.parse(decompressed);

            // Basic validation
            if (!parsed.info || !parsed.characteristics) {
                throw new Error('Data does not look like a valid character sheet');
            }

            dispatch({ type: 'IMPORT_DATA', payload: parsed });
            setIsOpen(false);
            // Optional: alert('Character imported successfully!');
        } catch (e) {
            console.error(e);
            setError('Failed to import. Ensure the string is correct.');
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
                <button className="btn btn-outline-primary" onClick={handleExport}>
                    Export Character
                </button>
                <button className="btn btn-outline-secondary" onClick={openImport}>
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
                                        <p>Copy this text to save your character data:</p>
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
                                            />
                                        </div>
                                        {error && <div className="alert alert-danger">{error}</div>}
                                        <button className="btn btn-primary w-100" onClick={handleImport}>
                                            Load Character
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
