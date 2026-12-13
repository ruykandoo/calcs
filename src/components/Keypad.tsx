import React from 'react';
import type { CalculatorMode } from '../types/calculator';

interface KeypadProps {
  mode: CalculatorMode;
  onButtonClick: (value: string) => void;
}

export const Keypad: React.FC<KeypadProps> = ({ mode, onButtonClick }) => {
  return (
    <div className={`calculator-keypad ${mode}`}>
      {mode === 'scientific' && (
        <div className="keypad-scientific-grid">
          <button className="btn sci" onClick={() => onButtonClick('sin(')}>sin</button>
          <button className="btn sci" onClick={() => onButtonClick('cos(')}>cos</button>
          <button className="btn sci" onClick={() => onButtonClick('tan(')}>tan</button>
          <button className="btn sci" onClick={() => onButtonClick('log(')}>log</button>
          <button className="btn sci" onClick={() => onButtonClick('ln(')}>ln</button>
          <button className="btn sci" onClick={() => onButtonClick('sqrt(')}>√</button>
          <button className="btn sci" onClick={() => onButtonClick('^')}>x^y</button>
          <button className="btn sci" onClick={() => onButtonClick('π')}>π</button>
          <button className="btn sci" onClick={() => onButtonClick('e')}>e</button>
          <button className="btn sci" onClick={() => onButtonClick('!')}>n!</button>
          <button className="btn sci" onClick={() => onButtonClick('MC')}>MC</button>
          <button className="btn sci" onClick={() => onButtonClick('MR')}>MR</button>
          <button className="btn sci" onClick={() => onButtonClick('M+')}>M+</button>
          <button className="btn sci" onClick={() => onButtonClick('M-')}>M-</button>
          <button className="btn sci" onClick={() => onButtonClick('(')}>(</button>
          <button className="btn sci" onClick={() => onButtonClick(')')}>)</button>
        </div>
      )}

      <div className="keypad-main-grid">
        <button className="btn action" onClick={() => onButtonClick('AC')}>AC</button>
        <button className="btn action" onClick={() => onButtonClick('DEL')}>⌫</button>
        <button className="btn action" onClick={() => onButtonClick('%')}>%</button>
        <button className="btn operator" onClick={() => onButtonClick('÷')}>÷</button>

        <button className="btn number" onClick={() => onButtonClick('7')}>7</button>
        <button className="btn number" onClick={() => onButtonClick('8')}>8</button>
        <button className="btn number" onClick={() => onButtonClick('9')}>9</button>
        <button className="btn operator" onClick={() => onButtonClick('×')}>×</button>

        <button className="btn number" onClick={() => onButtonClick('4')}>4</button>
        <button className="btn number" onClick={() => onButtonClick('5')}>5</button>
        <button className="btn number" onClick={() => onButtonClick('6')}>6</button>
        <button className="btn operator" onClick={() => onButtonClick('−')}>−</button>

        <button className="btn number" onClick={() => onButtonClick('1')}>1</button>
        <button className="btn number" onClick={() => onButtonClick('2')}>2</button>
        <button className="btn number" onClick={() => onButtonClick('3')}>3</button>
        <button className="btn operator" onClick={() => onButtonClick('+')}>+</button>

        <button className="btn number zero" onClick={() => onButtonClick('0')}>0</button>
        <button className="btn number" onClick={() => onButtonClick('.')}>.</button>
        <button className="btn equals" onClick={() => onButtonClick('=')}>=</button>
      </div>
    </div>
  );
};
