import React, { useEffect, useRef } from "react";

interface ConfirmDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  onConfirm,
  onCancel,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement;
    
    const dialogElement = dialogRef.current;
    if (dialogElement) {
      const focusable = dialogElement.querySelectorAll<HTMLElement>(
        "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
      );
      
      const firstElement = focusable[0];
      const lastElement = focusable[focusable.length - 1];

      // Focus "Keep playing" first to prevent accidental resets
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
          onCancel();
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        previousFocus?.focus();
      };
    }
  }, [onCancel]);

  return (
    <div className="modal-overlay" onClick={onCancel} role="presentation">
      <div
        className="modal-content confirm-dialog"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-desc"
        onClick={(e) => e.stopPropagation()} // Prevent overlay click closing
      >
        <h3 id="confirm-title" className="modal-title small-title">
          Reset Board?
        </h3>
        <p id="confirm-desc" className="modal-description">
          Your current game progress will be lost. Would you like to proceed?
        </p>

        <div className="modal-actions horizontal-actions">
          <button
            onClick={onConfirm}
            className="modal-btn btn-danger"
            aria-label="Yes, reset the board and start new game"
          >
            New Game
          </button>
          <button
            onClick={onCancel}
            className="modal-btn btn-primary"
            aria-label="No, keep playing current game"
          >
            Keep Playing
          </button>
        </div>
      </div>
    </div>
  );
};
