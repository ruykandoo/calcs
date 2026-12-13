import React from 'react';
import type { CalculatorMode, CalculatorTheme } from '../types/calculator';

interface NavbarProps {
  mode: CalculatorMode;
  setMode: (mode: CalculatorMode) => void;
  theme: CalculatorTheme;
  setTheme: (theme: CalculatorTheme) => void;
  onToggleHistory: () => void;
  historyCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  mode,
  setMode,
  theme,
  setTheme,
  onToggleHistory,
  historyCount,
}) => {
  return (
    <header className="calculator-navbar">
      <div className="navbar-brand">
        <span className="brand-icon">⚡</span>
        <h1>Basic Calc</h1>
      </div>
      <div className="navbar-controls">
        <div className="mode-switch">
          <button
            className={`mode-btn ${mode === 'standard' ? 'active' : ''}`}
            onClick={() => setMode('standard')}
          >
            Standard
          </button>
          <button
            className={`mode-btn ${mode === 'scientific' ? 'active' : ''}`}
            onClick={() => setMode('scientific')}
          >
            Scientific
          </button>
        </div>
        <button
          className="icon-btn history-toggle-btn"
          onClick={onToggleHistory}
          title="Toggle History"
        >
          🕒 <span className="badge">{historyCount}</span>
        </button>
        <button
          className="icon-btn theme-toggle-btn"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          title="Toggle Theme"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
};
