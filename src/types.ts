/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AppView = 'game' | 'high-scores' | 'mouse-calibration';

export type GameDifficulty = 'easy' | 'medium' | 'hard' | 'nightmare';

export interface GameSettings {
  difficulty: GameDifficulty;
  soundEnabled: boolean;
  crtEnabled: boolean;
  dynamicCamera: boolean;
  mouseSensitivity: number; // 0.1 to 3.0
  winningScore: number;
}

export interface HighScoreEntry {
  id: string;
  name: string;
  playerScore: number;
  cpuScore: number;
  difficulty: GameDifficulty;
  date: string;
}

export interface CalibrationTarget {
  id: string;
  x: number; // percentage width (5% - 95%)
  y: number; // percentage height (5% - 95%)
  clicked: boolean;
}
