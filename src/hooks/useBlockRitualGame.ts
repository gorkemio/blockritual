import { useState, useEffect, useCallback } from "react";
import { Board, Piece, GameState, PreviousGameState } from "../game/types";
import { createEmptyBoard } from "../game/board";
import { placePiece } from "../game/placement";
import { checkAndClearLines } from "../game/clears";
import { calculateScore } from "../game/scoring";
import { generatePieces } from "../game/generator";
import { checkGameOver } from "../game/gameOver";
import { MAX_UNDO_STATES } from "../game/constants";
import {
  saveGameState,
  loadGameState,
  savePreferences,
  loadPreferences,
  saveStats,
  loadStats,
  loadSoundPreference,
  saveSoundPreference,
} from "../game/storage";
import { audioEngine } from "../audio/audioEngine";

export function useBlockRitualGame() {
  const [board, setBoard] = useState<Board>(createEmptyBoard);
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [clears, setClears] = useState(0);
  const [combo, setCombo] = useState(0);
  const [streak, setStreak] = useState(0);
  const [status, setStatus] = useState<"playing" | "game-over">("playing");
  const [previousStates, setPreviousStates] = useState<PreviousGameState[]>([]);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [isSoundOn, setIsSoundOn] = useState(false);

  // Load state and stats on mount
  useEffect(() => {
    const savedState = loadGameState();
    const stats = loadStats();
    const prefTheme = loadPreferences();
    const prefSound = loadSoundPreference();

    setTheme(prefTheme);
    setIsSoundOn(prefSound);
    audioEngine.setMute(!prefSound);
    document.documentElement.setAttribute("data-theme", prefTheme);

    const loadedBestScore = Math.max(stats.bestScore, savedState ? savedState.bestScore : 0);
    setBestScore(loadedBestScore);

    if (savedState) {
      setBoard(savedState.board);
      setPieces(savedState.pieces);
      setSelectedPieceId(savedState.selectedPieceId);
      setScore(savedState.score);
      setMoves(savedState.moves);
      setClears(savedState.clears);
      setCombo(savedState.combo);
      setStreak(savedState.streak);
      setStatus(savedState.status);
      setPreviousStates(savedState.previousStates);
    } else {
      // Initialize new game if no saved state
      const initialPieces = generatePieces(0);
      setPieces(initialPieces);
    }
  }, []);

  // Save state helper
  const persistState = useCallback(
    (
      newBoard: Board,
      newPieces: Piece[],
      newSelectedPieceId: string | null,
      newScore: number,
      newBestScore: number,
      newMoves: number,
      newClears: number,
      newCombo: number,
      newStreak: number,
      newStatus: "playing" | "game-over",
      newPreviousStates: PreviousGameState[]
    ) => {
      const stateToSave: GameState = {
        board: newBoard,
        pieces: newPieces,
        selectedPieceId: newSelectedPieceId,
        score: newScore,
        bestScore: newBestScore,
        moves: newMoves,
        clears: newClears,
        combo: newCombo,
        streak: newStreak,
        status: newStatus,
        previousStates: newPreviousStates,
      };
      saveGameState(stateToSave);
      saveStats(newBestScore);
    },
    []
  );

  const selectPiece = useCallback((id: string | null) => {
    setSelectedPieceId(id);
  }, []);

  const placePieceAt = useCallback(
    (targetRow: number, targetCol: number): boolean => {
      if (!selectedPieceId) return false;
      const piece = pieces.find((p) => p.id === selectedPieceId);
      if (!piece) return false;

      try {
        // 1. Place piece
        const nextBoard = placePiece(board, piece, targetRow, targetCol);

        // 2. Scan and clear lines
        const clearResult = checkAndClearLines(nextBoard);

        // 3. Score calculation
        const scoreResult = calculateScore(piece.cells.length, clearResult.clearedLinesCount, streak);
        const nextScore = score + scoreResult.addedScore;
        const nextBestScore = Math.max(bestScore, nextScore);
        const nextMoves = moves + 1;
        const nextClears = clears + clearResult.clearedLinesCount;
        const nextCombo = clearResult.clearedLinesCount > 1 ? clearResult.clearedLinesCount : 0;
        const nextStreak = scoreResult.newStreak;

        // 4. Update pieces list
        const remainingPieces = pieces.filter((p) => p.id !== selectedPieceId);
        let finalPieces = remainingPieces;
        if (remainingPieces.length === 0) {
          finalPieces = generatePieces(nextScore);
        }

        // 5. Game Over check
        const isOver = checkGameOver(clearResult.board, finalPieces);
        const nextStatus = isOver ? "game-over" : "playing";

        // Play appropriate Web Audio synthesizer sound
        if (nextStatus === "game-over") {
          audioEngine.play("gameover");
        } else if (clearResult.clearedLinesCount > 1) {
          audioEngine.play("combo");
        } else if (clearResult.clearedLinesCount === 1) {
          audioEngine.play("clear");
        } else {
          audioEngine.play("place");
        }

        // 6. Push to undo history stack (limit to max count)
        const currentPreviousState: PreviousGameState = {
          board,
          pieces,
          score,
          moves,
          clears,
          combo,
          streak,
        };
        const nextPreviousStates = [currentPreviousState, ...previousStates].slice(0, MAX_UNDO_STATES);

        // 7. Update states
        setBoard(clearResult.board);
        setPieces(finalPieces);
        setSelectedPieceId(null);
        setScore(nextScore);
        setBestScore(nextBestScore);
        setMoves(nextMoves);
        setClears(nextClears);
        setCombo(nextCombo);
        setStreak(nextStreak);
        setStatus(nextStatus);
        setPreviousStates(nextPreviousStates);

        // 8. Persist to LocalStorage
        persistState(
          clearResult.board,
          finalPieces,
          null,
          nextScore,
          nextBestScore,
          nextMoves,
          nextClears,
          nextCombo,
          nextStreak,
          nextStatus,
          nextPreviousStates
        );

        return true;
      } catch {
        // Placement invalid, ignore (handled in component with short visual feedback)
        return false;
      }
    },
    [board, pieces, selectedPieceId, score, bestScore, moves, clears, combo, streak, previousStates, persistState]
  );

  const undoLastMove = useCallback(() => {
    if (previousStates.length === 0) return;

    audioEngine.play("undo");
    const [lastState, ...remainingStates] = previousStates;

    setBoard(lastState.board);
    setPieces(lastState.pieces);
    setSelectedPieceId(null);
    setScore(lastState.score);
    setMoves(lastState.moves);
    setClears(lastState.clears);
    setCombo(lastState.combo);
    setStreak(lastState.streak);
    setStatus("playing"); // Game over state is undone if we return to a playable state
    setPreviousStates(remainingStates);

    persistState(
      lastState.board,
      lastState.pieces,
      null,
      lastState.score,
      bestScore, // keep best score
      lastState.moves,
      lastState.clears,
      lastState.combo,
      lastState.streak,
      "playing",
      remainingStates
    );
  }, [previousStates, bestScore, persistState]);

  const startNewGame = useCallback(() => {
    audioEngine.play("reset");
    const emptyBoard = createEmptyBoard();
    const freshPieces = generatePieces(0);

    setBoard(emptyBoard);
    setPieces(freshPieces);
    setSelectedPieceId(null);
    setScore(0);
    setMoves(0);
    setClears(0);
    setCombo(0);
    setStreak(0);
    setStatus("playing");
    setPreviousStates([]);

    persistState(emptyBoard, freshPieces, null, 0, bestScore, 0, 0, 0, 0, "playing", []);
  }, [bestScore, persistState]);

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    savePreferences(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  }, [theme]);

  const toggleSound = useCallback(() => {
    const nextSound = !isSoundOn;
    setIsSoundOn(nextSound);
    saveSoundPreference(nextSound);
    audioEngine.setMute(!nextSound);
    if (nextSound) {
      audioEngine.play("toggle");
    }
  }, [isSoundOn]);

  return {
    board,
    pieces,
    selectedPieceId,
    score,
    bestScore,
    moves,
    clears,
    combo,
    streak,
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
  };
}
