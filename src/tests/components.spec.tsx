import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ScorePanel } from "../components/ScorePanel";
import { Controls } from "../components/Controls";
import { PieceTray } from "../components/PieceTray";
import { Piece } from "../game/types";

describe("UI Components", () => {
  describe("ScorePanel", () => {
    it("should render score values correctly", () => {
      render(
        <ScorePanel
          score={123}
          bestScore={456}
          moves={45}
          clears={2}
          combo={0}
        />
      );

      expect(screen.getByText("123")).toBeInTheDocument();
      expect(screen.getByText("456")).toBeInTheDocument();
      expect(screen.getByText("45")).toBeInTheDocument();
      expect(screen.getByLabelText("Cleared lines: 2")).toBeInTheDocument();
    });

    it("should render combo alert badge when combo > 1", () => {
      render(
        <ScorePanel
          score={0}
          bestScore={0}
          moves={0}
          clears={0}
          combo={3}
        />
      );

      expect(screen.getByText("+3x Line Combo!")).toBeInTheDocument();
    });
  });

  describe("Controls", () => {
    it("should enable/disable undo button based on canUndo prop", () => {
      const mockUndo = vi.fn();
      const mockNewGame = vi.fn();

      const { rerender } = render(
        <Controls canUndo={false} onUndo={mockUndo} onNewGameClick={mockNewGame} />
      );

      const undoBtn = screen.getByRole("button", { name: /undo/i });
      expect(undoBtn).toBeDisabled();

      // Rerender with canUndo true
      rerender(
        <Controls canUndo={true} onUndo={mockUndo} onNewGameClick={mockNewGame} />
      );
      expect(undoBtn).not.toBeDisabled();

      // Click it
      fireEvent.click(undoBtn);
      expect(mockUndo).toHaveBeenCalledTimes(1);
    });

    it("should fire new game callback on click", () => {
      const mockUndo = vi.fn();
      const mockNewGame = vi.fn();

      render(
        <Controls canUndo={false} onUndo={mockUndo} onNewGameClick={mockNewGame} />
      );

      const newBtn = screen.getByRole("button", { name: /start a new game board/i });
      fireEvent.click(newBtn);
      expect(mockNewGame).toHaveBeenCalledTimes(1);
    });
  });

  describe("PieceTray", () => {
    const mockPieces: Piece[] = [
      {
        id: "p1",
        shapeId: "single",
        cells: [{ row: 0, col: 0 }],
        accent: "coral",
      },
      {
        id: "p2",
        shapeId: "domino-vertical",
        cells: [
          { row: 0, col: 0 },
          { row: 1, col: 0 },
        ],
        accent: "cyan",
      },
    ];

    it("should render available pieces and trigger selection", () => {
      const mockSelect = vi.fn();

      render(
        <PieceTray
          pieces={mockPieces}
          selectedPieceId={null}
          onSelectPiece={mockSelect}
        />
      );

      // We should see the slots (two active, one empty slot)
      const slotButtons = screen.getAllByRole("button");
      expect(slotButtons.length).toBe(2); // Only buttons for non-empty pieces

      // Select first piece
      fireEvent.click(slotButtons[0]);
      expect(mockSelect).toHaveBeenCalledWith("p1");
    });

    it("should highlight the selected piece and dim others", () => {
      const mockSelect = vi.fn();

      render(
        <PieceTray
          pieces={mockPieces}
          selectedPieceId="p1"
          onSelectPiece={mockSelect}
        />
      );

      const slotButtons = screen.getAllByRole("button");
      expect(slotButtons[0].className).toContain("selected");
      expect(slotButtons[1].className).toContain("dimmed");
    });
  });
});
