import React, { useEffect, useRef } from "react";

interface HelpModalProps {
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ onClose }) => {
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

      if (lastElement) {
        lastElement.focus();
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
        if (e.key === "Escape") {
          e.preventDefault();
          onClose();
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        previousFocus?.focus();
      };
    }
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className="modal-content help-modal"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-title"
        onClick={(e) => e.stopPropagation()} // Prevent overlay click closing
      >
        <h2 id="help-title" className="modal-title">
          How to Play
        </h2>

        <div className="help-section">
          <h3>Objective</h3>
          <p>
            Block Ritual is a serene, strategic puzzle. Your goal is to place shapes on the board and clear space by completing horizontal rows or vertical columns.
          </p>
        </div>

        <div className="help-section">
          <h3>Rules</h3>
          <ul className="help-list">
            <li>Select a shape, then click or tap a cell on the board to place it.</li>
            <li>Place all three shapes in your tray to receive a new set.</li>
            <li>Complete a row or column to clear it. Clearing multiple lines at once scores a <strong>Combo multiplier</strong>.</li>
            <li>Clearing lines in consecutive turns builds your <strong>Streak 🔥</strong>.</li>
            <li>If none of the shapes in your tray fit anywhere on the board, the game ends.</li>
          </ul>
        </div>

        <div className="help-section">
          <h3>Controls</h3>
          <ul className="help-list">
            <li>
              <strong>Mouse/Touch:</strong> Click to select a shape, click on board to place.
            </li>
            <li>
              <strong>Keyboard:</strong>
              <ul className="sub-list">
                <li><code>Tab</code>: Select shapes and game action buttons.</li>
                <li><code>Arrow Keys</code>: Move placement cursor on the board.</li>
                <li><code>Space</code> / <code>Enter</code>: Place selected shape on current cell.</li>
                <li><code>Escape</code>: Deselect shape or close menus.</li>
                <li><code>Ctrl+Z</code> / <code>Cmd+Z</code>: Undo last move.</li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="modal-actions">
          <button
            onClick={onClose}
            className="modal-btn btn-primary"
            aria-label="Close help guide"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
