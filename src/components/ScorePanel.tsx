import React from "react";

interface ScorePanelProps {
  score: number;
  bestScore: number;
  moves: number;
  clears: number;
  combo: number;
}

export const ScorePanel: React.FC<ScorePanelProps> = ({
  score,
  bestScore,
  moves,
  clears,
  combo,
}) => {
  return (
    <section className="score-panel" aria-label="Game Statistics">
      <div className="stat-card" aria-live="polite">
        <span className="stat-label">Score</span>
        <span className="stat-value">{score}</span>
      </div>
      
      <div className="stat-card">
        <span className="stat-label">Best</span>
        <span className="stat-value">{bestScore}</span>
      </div>

      <div className="stat-card">
        <span className="stat-label">Moves</span>
        <span className="stat-value">{moves}</span>
      </div>

      <div className="stat-card" aria-live="polite">
        <span className="stat-label">Clears</span>
        <span className="stat-value" aria-label={`Cleared lines: ${clears}`}>{clears}</span>
      </div>

      {combo > 1 && (
        <div className="combo-alert-badge" aria-live="assertive">
          +{combo}x Line Combo!
        </div>
      )}
    </section>
  );
};
