import React, { useEffect, useRef } from "react";

interface GameOverModalProps {
  score: number;
  bestScore: number;
  canUndo: boolean;
  onRestart: () => void;
  onUndo: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  score,
  bestScore,
  canUndo,
  onRestart,
  onUndo,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement;
    
    const modalElement = modalRef.current;
    if (modalElement) {
      const focusable = modalElement.querySelectorAll<HTMLElement>(
        "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
      );
      
      const firstElement = focusable[0];
      const lastElement = focusable[focusable.length - 1];

      if (firstElement) {
        firstElement.focus();
      }

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Tab") {
          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              e.preventDefault();
              lastElement?.focus();
            }
          } else {
            if (document.activeElement === lastElement) {
              e.preventDefault();
              firstElement?.focus();
            }
          }
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        previousFocus?.focus();
      };
    }
  }, []);

  return (
    <div className="modal-overlay" role="presentation">
      <div
        className="modal-content game-over-modal"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="game-over-title"
        aria-describedby="game-over-desc"
      >
        <div className="game-over-icon">
          {/* Hourglass or Warning Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-coral)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 2h14M5 22h14M19 2v4c0 3.3-2.7 6-6 6h-2c-3.3 0-6-2.7-6-6V2M5 22v-4c0-3.3 2.7-6 6-6h2c3.3 0 6 2.7 6 6v4" />
          </svg>
        </div>

        <h2 id="game-over-title" className="modal-title">
          No More Space
        </h2>
        <p id="game-over-desc" className="modal-description">
          The grid has run out of valid spaces for the remaining shapes.
        </p>

        <div className="score-summary">
          <div className="summary-stat">
            <span className="summary-label">Final Score</span>
            <span className="summary-value">{score}</span>
          </div>
          <div className="summary-stat">
            <span className="summary-label">High Score</span>
            <span className="summary-value">{bestScore}</span>
          </div>
        </div>

        <div className="modal-actions vertical-actions">
          <button
            onClick={onRestart}
            className="modal-btn btn-primary"
            aria-label="Restart a new board"
          >
            Try Again
          </button>
          
          {canUndo && (
            <button
              onClick={onUndo}
              className="modal-btn btn-secondary"
              aria-label="Undo the last move to rescue this board"
            >
              Undo Last Move
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
