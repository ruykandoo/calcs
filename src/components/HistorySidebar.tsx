import React from 'react';
import type { HistoryItem } from '../types/calculator';

interface HistorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onSelectHistory: (item: HistoryItem) => void;
  onClearHistory: () => void;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({
  isOpen,
  onClose,
  history,
  onSelectHistory,
  onClearHistory,
}) => {
  if (!isOpen) return null;

  return (
    <aside className="history-sidebar">
      <div className="history-header">
        <h3>Calculation History</h3>
        <div className="history-actions">
          {history.length > 0 && (
            <button className="clear-history-btn" onClick={onClearHistory} title="Clear History">
              🗑️ Clear
            </button>
          )}
          <button className="close-sidebar-btn" onClick={onClose} title="Close History">
            ✕
          </button>
        </div>
      </div>
      <div className="history-list">
        {history.length === 0 ? (
          <p className="no-history">No history yet</p>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              className="history-item"
              onClick={() => onSelectHistory(item)}
              title="Click to load result"
            >
              <div className="history-expr">{item.expression}</div>
              <div className="history-res">= {item.result}</div>
            </div>
          ))
        )}
      </div>
    </aside>
  );
};
