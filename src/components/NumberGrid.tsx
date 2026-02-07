import React from 'react';

interface NumberGridProps {
    value: number;
    max: number;
    onChange: (value: number) => void;
    label?: string;
    className?: string;
    highlightValue?: number;
}

export const NumberGrid: React.FC<NumberGridProps> = ({ value, max, onChange, label, className = '', highlightValue }) => {
    // Determine the range of numbers to display. 
    // Usually for Sanity it's 0 to 99.
    const numbers = Array.from({ length: max + 1 }, (_, i) => i);

    return (
        <div className={className}>
            {label && <label className="form-label d-block fw-bold">{label}</label>}
            <div className="d-flex flex-wrap" style={{ gap: '2px' }}>
                {numbers.map((num) => {
                    const isSelected = num === value;
                    const isHighlighted = num === highlightValue;

                    let bgClass = 'bg-white text-muted border-light-subtle';
                    if (isSelected) {
                        bgClass = 'bg-primary text-white border-primary';
                    } else if (isHighlighted) {
                        bgClass = 'bg-info bg-opacity-25 text-dark border-info fw-bold';
                    }

                    return (
                        <div
                            key={num}
                            onClick={() => onChange(num)}
                            className={`
                                d-flex justify-content-center align-items-center border rounded
                                ${bgClass}
                            `}
                            style={{
                                width: '28px',
                                height: '28px',
                                fontSize: '11px',
                                cursor: 'pointer',
                                userSelect: 'none',
                                transition: 'all 0.1s ease-in-out'
                            }}
                            title={isHighlighted ? `Starting Value: ${num}` : `Set to ${num}`}
                        >
                            {num}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
