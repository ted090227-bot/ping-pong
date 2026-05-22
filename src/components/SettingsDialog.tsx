/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GameSettings, GameDifficulty } from '../types';

interface SettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  settings: GameSettings;
  setSettings: (settings: GameSettings) => void;
}

export default function SettingsDialog({
  isOpen,
  onClose,
  settings,
  setSettings
}: SettingsDialogProps) {
  if (!isOpen) return null;

  const difficulties: { value: GameDifficulty; label: string; desc: string }[] = [
    { value: 'easy', label: 'EASY', desc: 'Slow response pace. Ideal for quick warming.' },
    { value: 'medium', label: 'MEDIUM', desc: 'Capable automation. Approximates human reaction.' },
    { value: 'hard', label: 'HARD', desc: 'Swift coordination. Challenging precision.' },
    { value: 'nightmare', label: 'NIGHTMARE', desc: 'Zero latency predictions. Absolute simulation.' }
  ];

  const updateDifficulty = (difficulty: GameDifficulty) => {
    setSettings({ ...settings, difficulty });
  };

  const toggleSound = () => {
    setSettings({ ...settings, soundEnabled: !settings.soundEnabled });
  };

  const toggleCrt = () => {
    setSettings({ ...settings, crtEnabled: !settings.crtEnabled });
  };

  const toggleCamera = () => {
    setSettings({ ...settings, dynamicCamera: !settings.dynamicCamera });
  };

  const handleSensitivity = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSettings({ ...settings, mouseSensitivity: parseFloat(e.target.value) });
  };

  const handleWinningScore = (score: number) => {
    setSettings({ ...settings, winningScore: score });
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 font-mono">
      <div className="w-full max-w-lg bg-surface-container-low border-2 border-primary-retro p-6 relative flicker-effect shadow-[0_0_20px_rgba(255,255,255,0.2)]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 border border-outline-retro hover:border-primary-retro text-outline-retro hover:text-primary-retro px-2 py-1 text-xs select-none"
        >
          [ESC] CLOSE
        </button>

        <h2 className="font-space text-lg md:text-xl font-bold text-primary-retro mb-4 border-b border-surface-container-highest pb-2 flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary-fixed-dim">settings</span>
          SYSTEM CONFIGURATION
        </h2>

        <div className="space-y-5 my-4 pr-1 max-h-[70vh] overflow-y-auto">
          {/* Difficulty Section */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-outline-retro tracking-widest uppercase block">
              CPU PROCESSOR ACCELERATION
            </span>
            <div className="grid grid-cols-2 gap-2">
              {difficulties.map((diff) => (
                <button
                  key={diff.value}
                  onClick={() => updateDifficulty(diff.value)}
                  className={`border p-2.5 text-left text-xs transition-all relative ${
                    settings.difficulty === diff.value
                      ? 'border-secondary-fixed text-secondary-fixed bg-surface-container-high'
                      : 'border-surface-container-highest text-outline-retro hover:border-primary-retro hover:text-primary-retro'
                  }`}
                >
                  <div className="font-bold tracking-wider">{diff.label}</div>
                  <div className="text-[9px] text-outline-retro mt-0.5 leading-tight">{diff.desc}</div>
                  {settings.difficulty === diff.value && (
                    <div className="absolute right-2 top-2 w-1.5 h-1.5 bg-secondary-fixed" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Mouse Sensitivity */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-outline-retro">
              <span className="tracking-widest uppercase">MOUSE SENSITIVITY SCAN</span>
              <span className="text-secondary-fixed font-space">{settings.mouseSensitivity.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.3"
              max="2.5"
              step="0.1"
              value={settings.mouseSensitivity}
              onChange={handleSensitivity}
              className="w-full h-1 bg-surface-container-highest appearance-none cursor-pointer accent-primary-retro my-2 border-0 focus:outline-none"
            />
            <span className="text-[9px] text-outline-retro leading-tight block">
              Adjusts paddle motion scale based on mouse coordinates. Calibrate is recommended.
            </span>
          </div>

          {/* Target Score Selection */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-outline-retro tracking-widest uppercase block">
              TARGET VALUE OF SUCCESS (WINNING SCORE)
            </span>
            <div className="flex gap-3">
              {[5, 11, 21].map((score) => (
                <button
                  key={score}
                  onClick={() => handleWinningScore(score)}
                  className={`flex-1 py-1 px-3 border text-xs font-bold ${
                    settings.winningScore === score
                      ? 'border-primary-retro bg-primary-retro text-background-retro font-black'
                      : 'border-surface-container-highest text-outline-retro hover:border-primary-retro'
                  }`}
                >
                  {score} PTS
                </button>
              ))}
            </div>
          </div>

          {/* Audio Modules toggle */}
          <div className="flex items-center justify-between border-t border-surface-container-highest pt-3">
            <div>
              <span className="text-xs font-bold text-primary-retro block">SOUND FREQUENCY SYNTH</span>
              <span className="text-[10px] text-outline-retro">Oscillator waves for retro bleeps.</span>
            </div>
            <button
              onClick={toggleSound}
              className={`border px-3 py-1 text-xs font-bold tracking-widest ${
                settings.soundEnabled
                  ? 'border-secondary-fixed-dim text-secondary-fixed bg-surface-container shadow-[0_0_4px_rgba(0,230,57,0.3)]'
                  : 'border-surface-container-highest text-outline-retro'
              }`}
            >
              {settings.soundEnabled ? 'ENABLED' : 'MUTED'}
            </button>
          </div>

          {/* CRT Filter toggle */}
          <div className="flex items-center justify-between border-t border-surface-container-highest pt-3">
            <div>
              <span className="text-xs font-bold text-primary-retro block">CRT MONITOR SHADER</span>
              <span className="text-[10px] text-outline-retro">Scanline simulation and micro-flickering.</span>
            </div>
            <button
              onClick={toggleCrt}
              className={`border px-3 py-1 text-xs font-bold tracking-widest ${
                settings.crtEnabled
                  ? 'border-secondary-fixed-dim text-secondary-fixed bg-surface-container shadow-[0_0_4px_rgba(0,230,57,0.3)]'
                  : 'border-surface-container-highest text-outline-retro'
              }`}
            >
              {settings.crtEnabled ? 'ACTIVE' : 'OFF'}
            </button>
          </div>

          {/* Dynamic Details toggle */}
          <div className="flex items-center justify-between border-t border-surface-container-highest pt-3">
            <div>
              <span className="text-xs font-bold text-primary-retro block">DYNAMIC POV CAMERA</span>
              <span className="text-[10px] text-outline-retro">Camera lens tracking for dramatic ball perspective.</span>
            </div>
            <button
              onClick={toggleCamera}
              className={`border px-3 py-1 text-xs font-bold tracking-widest ${
                settings.dynamicCamera
                  ? 'border-secondary-fixed-dim text-secondary-fixed bg-surface-container shadow-[0_0_4px_rgba(0,230,57,0.3)]'
                  : 'border-surface-container-highest text-outline-retro'
              }`}
            >
              {settings.dynamicCamera ? 'ON' : 'FIXED'}
            </button>
          </div>
        </div>

        {/* Footer info code line */}
        <div className="border-t border-surface-container-highest pt-3 mt-2 text-[9px] text-outline-retro text-right">
          SYS_SET_REV: C200 // OK
        </div>
      </div>
    </div>
  );
}
