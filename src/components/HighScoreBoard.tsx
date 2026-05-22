/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { HighScoreEntry } from '../types';

interface HighScoreBoardProps {
  onBackToMatch: () => void;
}

const DEFAULT_SCORES: HighScoreEntry[] = [
  { id: '1', name: 'SYS_ADMIN', playerScore: 11, cpuScore: 2, difficulty: 'nightmare', date: '1972-11-29' },
  { id: '2', name: 'ATARI_REV', playerScore: 11, cpuScore: 4, difficulty: 'hard', date: '1972-11-30' },
  { id: '3', name: 'USER_ZERO', playerScore: 11, cpuScore: 7, difficulty: 'medium', date: '2026-05-15' },
  { id: '4', name: 'CPU_LOGIC', playerScore: 11, cpuScore: 9, difficulty: 'easy', date: '2026-05-18' }
];

export default function HighScoreBoard({ onBackToMatch }: HighScoreBoardProps) {
  const [scores, setScores] = useState<HighScoreEntry[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem('pong3d_highscores');
    if (raw) {
      try {
        setScores(JSON.parse(raw));
      } catch (e) {
        setScores(DEFAULT_SCORES);
      }
    } else {
      setScores(DEFAULT_SCORES);
      localStorage.setItem('pong3d_highscores', JSON.stringify(DEFAULT_SCORES));
    }
  }, []);

  const clearScores = () => {
    if (confirm('REALLY PURGE TERMINAL SCORE REGISTERS?')) {
      localStorage.setItem('pong3d_highscores', JSON.stringify([]));
      setScores([]);
    }
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'easy': return 'text-secondary-fixed';
      case 'medium': return 'text-primary-retro';
      case 'hard': return 'text-orange-500';
      case 'nightmare': return 'text-tertiary-retro font-black animate-pulse';
      default: return 'text-outline-retro';
    }
  };

  return (
    <div className="w-full max-w-[850px] mx-auto p-4 md:p-8 font-mono space-y-6">
      <div className="bg-surface-container-low border-2 border-primary-retro p-6 flicker-effect shadow-[0_0_15px_rgba(255,255,255,0.1)]">
        
        {/* Board title */}
        <div className="flex justify-between items-center border-b border-surface-container-highest pb-3 mb-6">
          <div>
            <span className="text-xs uppercase text-secondary-fixed-dim tracking-[0.2em] font-bold block mb-1">
              RECORD REGISTER
            </span>
            <h2 className="font-space text-lg md:text-2xl font-bold text-primary-retro leading-none">
              TERMINAL HALL OF HEROES
            </h2>
          </div>
          <span className="material-symbols-outlined text-outline-retro text-2xl select-none">military_tech</span>
        </div>

        {/* Scores list */}
        {scores.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-surface-container-highest">
            <p className="text-outline-retro text-sm uppercase font-bold mb-4">
              NO HISTORIC SESSIONS PERSISTING
            </p>
            <button
              onClick={onBackToMatch}
              className="px-4 py-2 border border-primary-retro text-primary-retro hover:bg-primary-retro hover:text-background-retro text-xs transition-all tracking-wider uppercase"
            >
              Start First Match
            </button>
          </div>
        ) : (
          <div className="space-y-3.5 mb-8">
            {/* Table Header */}
            <div className="hidden sm:flex text-[10px] text-outline-retro font-bold uppercase tracking-wider pb-1 border-b border-surface-container-highest">
              <span className="w-12 text-center">RANK</span>
              <span className="flex-1">ID TAG</span>
              <span className="w-36">ACCELERATION</span>
              <span className="w-24 text-center">FINAL RESOLVE</span>
              <span className="w-28 text-right">TIMESTAMP</span>
            </div>

            {scores
              .sort((a, b) => {
                // Primary sorting: players core higher, if equal, lowest CPU score
                if (b.playerScore !== a.playerScore) {
                  return b.playerScore - a.playerScore;
                }
                return a.cpuScore - b.cpuScore;
              })
              .map((score, index) => (
                <div
                  key={score.id}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center text-xs text-primary-retro py-2 sm:py-0 border-b border-surface-container-highest/50 sm:border-0 hover:bg-surface-container-high/40 px-1"
                >
                  {/* Rank */}
                  <span className="sm:w-12 text-orange-400 sm:text-center font-bold text-sm sm:text-xs mb-1 sm:mb-0">
                    #{index + 1}
                  </span>

                  {/* ID / Name */}
                  <span className="flex-1 font-space text-sm sm:text-xs font-bold uppercase truncate">
                    {score.name}
                  </span>

                  {/* Dotted lines as filler */}
                  <span className="hidden sm:inline text-outline-retro/20 mx-2 flex-grow select-none">
                    ....................................................................
                  </span>

                  {/* Difficulty */}
                  <span className={`w-36 uppercase text-[11px] mb-1 sm:mb-0 ${getDifficultyColor(score.difficulty)}`}>
                    {score.difficulty}
                  </span>

                  {/* Score final ratio */}
                  <span className="w-24 sm:text-center text-xs font-space bg-surface-container-high px-2 py-0.5 border border-surface-container-highest sm:border-0 inline-block rounded-none font-bold mb-1.5 sm:mb-0">
                    <span className="text-secondary-fixed">{score.playerScore}</span> - <span className="text-tertiary-retro">{score.cpuScore}</span>
                  </span>

                  {/* Date */}
                  <span className="w-28 text-right font-courier text-[10px] text-outline-retro">
                    {score.date}
                  </span>
                </div>
              ))}
          </div>
        )}

        {/* Buttons / Actions */}
        <div className="flex flex-wrap gap-3 items-center justify-between border-t border-surface-container-highest pt-4">
          <button
            onClick={onBackToMatch}
            className="px-5 py-3 border-2 border-primary-retro text-primary-retro hover:bg-primary-retro hover:text-background-retro text-sm font-bold transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            BACK TO PLAYFIELD
          </button>

          {scores.length > 0 && (
            <button
              onClick={clearScores}
              className="px-3 py-1.5 border border-dashed border-tertiary-retro text-tertiary-retro hover:bg-tertiary-retro hover:text-white text-xs font-bold transition-all uppercase"
            >
              PURGE HALL DATA
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
