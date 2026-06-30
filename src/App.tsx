import React, { useState, useEffect } from "react";
import { useBlockRitualGame } from "./hooks/useBlockRitualGame";
import { useBoardSelection } from "./hooks/useBoardSelection";
import { useKeyboardPlacement } from "./hooks/useKeyboardPlacement";
import { Header } from "./components/Header";
import { ScorePanel } from "./components/ScorePanel";
import { Board } from "./components/Board";
import { PieceTray } from "./components/PieceTray";
import { Controls } from "./components/Controls";
import { GameOverModal } from "./components/GameOverModal";
import { ConfirmDialog } from "./components/ConfirmDialog";
import { HelpModal } from "./components/HelpModal";
import { UpdateToast } from "./components/UpdateToast";
import "./App.css";

const App: React.FC = () => {
  const {
    board,
    pieces,
    selectedPieceId,
    score,
    bestScore,
    moves,
    clears,
    combo,
    status,
    previousStates,
    theme,
    isSoundOn,
    selectPiece,
    placePieceAt,
    undoLastMove,
    startNewGame,
    toggleTheme,
    toggleSound,
  } = useBlockRitualGame();

  // Find the selected piece object
  const selectedPiece = pieces.find((p) => p.id === selectedPieceId) || null;

  // Board selection hook (handles mouse hovers and preview validation)
  const {
    previewCells,
    isPreviewValid,
    handleCellEnter,
    handleCellLeave,
    setHoveredCell,
  } = useBoardSelection({ board, selectedPiece });

  const {
    focusedCell,
    handleKeyDown,
    handleFocus,
    handleBlur,
  } = useKeyboardPlacement({
    selectedPiece,
    placePieceAt,
    selectPiece,
    setHoveredCell,
  });

  // Modal open states
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  // Global Keyboard Shortcuts (Ctrl+Z / Cmd+Z to Undo, Esc to deselect)
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Cmd+Z or Ctrl+Z to Undo
      const isUndoPressed = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z";
      
      if (isUndoPressed) {
        // Prevent default only if not typing in form fields
        const activeTag = document.activeElement?.tagName;
        if (activeTag !== "INPUT" && activeTag !== "TEXTAREA") {
          e.preventDefault();
          if (previousStates.length > 0 && status === "playing") {
            undoLastMove();
          }
        }
      }

      // Escape to deselect active piece
      if (e.key === "Escape" && selectedPieceId !== null) {
        e.preventDefault();
        selectPiece(null);
        setHoveredCell(null);
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, [previousStates, status, undoLastMove, selectedPieceId, selectPiece, setHoveredCell]);

  // Confirmation dialog check
  const handleNewGameClick = () => {
    // If player has progress (moves > 0 or score > 0) and the game is active, confirm before resetting
    if (moves > 0 && status === "playing") {
      setIsConfirmOpen(true);
    } else {
      startNewGame();
    }
  };

  const handleConfirmNewGame = () => {
    setIsConfirmOpen(false);
    startNewGame();
  };

  const handleCancelNewGame = () => {
    setIsConfirmOpen(false);
  };

  return (
    <main className="game-layout">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenHelp={() => setIsHelpOpen(true)}
        isSoundOn={isSoundOn}
        onToggleSound={toggleSound}
      />

      <ScorePanel
        score={score}
        bestScore={bestScore}
        moves={moves}
        clears={clears}
        combo={combo}
      />

      <Board
        board={board}
        selectedPiece={selectedPiece}
        previewCells={previewCells}
        isPreviewValid={isPreviewValid}
        focusedCell={focusedCell}
        onCellMouseEnter={handleCellEnter}
        onCellMouseLeave={handleCellLeave}
        onCellClick={placePieceAt}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />

      <PieceTray
        pieces={pieces}
        selectedPieceId={selectedPieceId}
        onSelectPiece={selectPiece}
      />

      <Controls
        canUndo={previousStates.length > 0}
        onUndo={undoLastMove}
        onNewGameClick={handleNewGameClick}
      />

      {/* Modals & Dialogs */}
      {status === "game-over" && (
        <GameOverModal
          score={score}
          bestScore={bestScore}
          canUndo={previousStates.length > 0}
          onRestart={startNewGame}
          onUndo={undoLastMove}
        />
      )}

      {isConfirmOpen && (
        <ConfirmDialog
          onConfirm={handleConfirmNewGame}
          onCancel={handleCancelNewGame}
        />
      )}

      {isHelpOpen && <HelpModal onClose={() => setIsHelpOpen(false)} />}

      <UpdateToast />
    </main>
  );
};

export default App;
