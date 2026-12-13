import React from 'react';

interface DisplayProps {
  expression: string;
  displayValue: string;
  memory: number;
  angleMode: 'deg' | 'rad';
  onToggleAngleMode: () => void;
}

export const Display: React.FC<DisplayProps> = ({
  expression,
  displayValue,
  memory,
  angleMode,
  onToggleAngleMode,
}) => {
  return (
    <div className="calculator-display">
      <div className="display-indicators">
        {memory !== 0 && <span className="indicator memory">M ({memory})</span>}
        <button className="indicator angle-btn" onClick={onToggleAngleMode} title="Toggle Angle Mode">
          {angleMode.toUpperCase()}
        </button>
      </div>
      <div className="expression-screen" title={expression || '0'}>
        {expression || '0'}
      </div>
      <div className="result-screen" title={displayValue}>
        {displayValue}
      </div>
    </div>
  );
};
