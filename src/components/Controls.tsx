import React from "react";

interface ControlsProps {
  canUndo: boolean;
  onUndo: () => void;
  onNewGameClick: () => void;
}

export const Controls: React.FC<ControlsProps> = ({
  canUndo,
  onUndo,
  onNewGameClick,
}) => {
  return (
    <section className="controls-panel" aria-label="Game Actions">
      <button
        onClick={onUndo}
        disabled={!canUndo}
        className="action-button undo-button"
        aria-label="Undo last move"
        title="Undo last move (Ctrl+Z / Cmd+Z)"
      >
        {/* Undo Arrow Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ marginRight: "6px" }}
        >
          <path d="M3 7v6h6" />
          <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
        </svg>
        Undo
      </button>

      <button
        onClick={onNewGameClick}
        className="action-button new-game-button"
        aria-label="Start a new game board"
      >
        {/* Restart Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ marginRight: "6px" }}
        >
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </svg>
        New Board
      </button>
    </section>
  );
};
