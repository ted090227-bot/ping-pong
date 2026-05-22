/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CalibrationTarget } from '../types';

interface MouseCalibrationProps {
  onApplyCalibration: (multiplier: number) => void;
  onCancel: () => void;
  currentSensitivity: number;
}

const TOTAL_TARGETS = 5;

export default function MouseCalibration({
  onApplyCalibration,
  onCancel,
  currentSensitivity
}: MouseCalibrationProps) {
  const [step, setStep] = useState<'intro' | 'calibrating' | 'success'>('intro');
  const [targets, setTargets] = useState<CalibrationTarget[]>([]);
  const [currentTargetIndex, setCurrentTargetIndex] = useState(0);
  const [startTime, setStartTime] = useState<number>(0);
  const [clickTimestamps, setClickTimestamps] = useState<number[]>([]);
  const [clickDeviations, setClickDeviations] = useState<number[]>([]); // in pixels
  const [calculatedSens, setCalculatedSens] = useState<number>(1.0);

  const startCalibration = () => {
    // Generate 5 targets distributed around the grid coordinates
    const gridPositions = [
      { x: 20, y: 30 },
      { x: 80, y: 25 },
      { x: 50, y: 50 },
      { x: 25, y: 75 },
      { x: 75, y: 70 }
    ];

    const generated: CalibrationTarget[] = gridPositions.map((pos, i) => ({
      id: `target-${i}`,
      x: pos.x,
      y: pos.y,
      clicked: false
    }));

    setTargets(generated);
    setCurrentTargetIndex(0);
    setClickTimestamps([]);
    setClickDeviations([]);
    setStep('calibrating');
    setStartTime(Date.now());
  };

  const handleTargetClick = (e: React.MouseEvent<HTMLButtonElement>, index: number) => {
    if (index !== currentTargetIndex) return;

    const now = Date.now();
    setClickTimestamps((prev) => [...prev, now]);

    // Calculate mouse click accuracy offset
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const clickX = e.clientX - (rect.left + rect.width / 2);
    const clickY = e.clientY - (rect.top + rect.height / 2);
    const dev = Math.sqrt(clickX * clickX + clickY * clickY);
    setClickDeviations((prev) => [...prev, dev]);

    if (index === TOTAL_TARGETS - 1) {
      // Calculate overall stats and dynamic multiplier
      const firstTime = startTime;
      const totalTimeMs = now - firstTime;
      const avgReactionTimeSec = totalTimeMs / TOTAL_TARGETS / 1000;
      const avgDevPix = dev; // simplified average target accuracy

      // High reaction speed + low deviation -> lower sensitivity for precision
      // Slow movement -> slightly higher sensitivity coefficients
      let sensMultiplier = 1.0;
      if (avgReactionTimeSec < 0.6) {
        sensMultiplier = 0.8; // High precision
      } else if (avgReactionTimeSec < 1.0) {
        sensMultiplier = 1.1; // Moderate adjustment
      } else {
        sensMultiplier = 1.5; // High responsiveness boost
      }

      setCalculatedSens(parseFloat(sensMultiplier.toFixed(2)));
      setStep('success');
    } else {
      setCurrentTargetIndex((prev) => prev + 1);
    }
  };

  const applyMultiplier = () => {
    onApplyCalibration(calculatedSens);
  };

  return (
    <div className="w-full max-w-[850px] mx-auto p-4 md:p-8 font-mono space-y-6">
      <div className="bg-surface-container-low border-2 border-primary-retro p-6 flicker-effect shadow-[0_0_15px_rgba(255,255,255,0.1)]">
        
        {/* Title pane */}
        <div className="flex justify-between items-center border-b border-surface-container-highest pb-3 mb-6">
          <div>
            <span className="text-xs uppercase text-secondary-fixed-dim tracking-[0.2em] font-bold block mb-1">
              ALIGNMENT REGISTER // CR200
            </span>
            <h2 className="font-space text-lg md:text-2xl font-bold text-primary-retro leading-none">
              COORDINATE MOUSE CALIBRATOR
            </h2>
          </div>
          <span className="material-symbols-outlined text-outline-retro text-2xl select-none">mouse</span>
        </div>

        {/* Intro Step */}
        {step === 'intro' && (
          <div className="space-y-6 py-6 text-center max-w-lg mx-auto">
            <div className="w-16 h-16 border-2 border-dashed border-outline-retro mx-auto flex items-center justify-center">
              <span className="material-symbols-outlined text-primary-retro text-3xl animate-bounce">
                radar
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="font-space font-bold text-primary-retro text-sm uppercase">
                ARM COORDINATION DIAGNOSTIC
              </h3>
              <p className="text-xs text-outline-retro leading-relaxed text-center">
                This diagnostic procedure scales the Vector coordinate sensitivity ratio to align with your personal physical acceleration pace. You will be prompted to target and select {TOTAL_TARGETS} phosphor crosshair targets on a digital grid matrix.
              </p>
              <p className="text-xs text-secondary-fixed font-bold leading-relaxed text-center">
                Current scale coef: {currentSensitivity.toFixed(2)}x
              </p>
            </div>
            
            <div className="flex justify-center gap-3">
              <button
                onClick={onCancel}
                className="px-4 py-2 border border-surface-container-highest text-outline-retro hover:border-primary-retro hover:text-primary-retro text-xs uppercase"
              >
                Cancel
              </button>
              <button
                onClick={startCalibration}
                className="px-6 py-3 bg-primary-retro text-background-retro font-bold text-xs hover:bg-secondary-fixed-dim uppercase"
              >
                BEGIN CALIBRATION SEQUENCE
              </button>
            </div>
          </div>
        )}

        {/* Calibrating Step */}
        {step === 'calibrating' && (
          <div className="relative w-full aspect-[16/10] bg-surface-container-lowest border border-surface-container-highest overflow-hidden select-none">
            {/* Grid Matrix backdrop */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 pointer-events-none opacity-10">
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className="border border-primary-retro" />
              ))}
            </div>

            {/* Matrix label HUD */}
            <div className="absolute top-3 left-3 font-mono text-[9px] text-outline-retro space-y-0.5 pointer-events-none">
              <div>REGISTER: MOUSE_INP_01</div>
              <div>SAMPLE: {currentTargetIndex + 1} / {TOTAL_TARGETS}</div>
            </div>

            <div className="absolute top-3 right-3 font-mono text-[9px] text-semibold text-secondary-fixed-dim tracking-widest pointer-events-none animate-pulse">
              CALIBRATING...
            </div>

            {/* Target Spawns */}
            {targets.map((target, idx) => {
              const isActive = idx === currentTargetIndex;
              if (!isActive) return null;

              return (
                <button
                  key={target.id}
                  onClick={(e) => handleTargetClick(e, idx)}
                  style={{
                    left: `${target.x}%`,
                    top: `${target.y}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                  className="absolute group w-12 h-12 flex items-center justify-center focus:outline-none focus:border-0 cursor-crosshair"
                >
                  {/* Outer coordinate ring indicator */}
                  <div className="absolute w-10 h-10 border border-double border-secondary-fixed animate-spin rounded-full opacity-40 group-hover:scale-110 transition-transform" />
                  
                  {/* Glowing central target node */}
                  <div className="w-4 h-4 rounded-full border border-secondary-fixed bg-background-retro flex items-center justify-center p-0.5">
                    <div className="w-1.5 h-1.5 bg-secondary-fixed rounded-full" />
                  </div>

                  {/* Cross lines of sights */}
                  <div className="absolute w-0.5 h-8 bg-secondary-fixed/50" />
                  <div className="absolute h-0.5 w-8 bg-secondary-fixed/50" />
                </button>
              );
            })}

            {/* Instructions Overlay */}
            <div className="absolute bottom-3 inset-x-0 text-center font-mono text-[10px] text-outline-retro tracking-wider pointer-events-none">
              STRIKE THE GLOWING COORDINATE RETICLE
            </div>
          </div>
        )}

        {/* Success / Report Step */}
        {step === 'success' && (
          <div className="space-y-6 py-6 text-center max-w-lg mx-auto">
            <div className="w-12 h-12 bg-secondary-fixed-dim text-background-retro mx-auto flex items-center justify-center p-2">
              <span className="material-symbols-outlined text-2xl font-black">
                done_all
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="font-space font-bold text-secondary-fixed text-sm uppercase">
                CALIBRATION METRICS RESOLVED
              </h3>
              
              <div className="bg-surface-container-lowest border border-surface-container-high p-4 text-left font-mono space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-outline-retro">REGISTER SEQUENCE:</span>
                  <span className="text-primary-retro font-semibold">SUCCESS // COMPLETE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-outline-retro">TOTAL DRIFT CORRECTION:</span>
                  <span className="text-primary-retro font-medium">MINIMAL</span>
                </div>
                <div className="flex justify-between border-t border-surface-container-highest pt-2 text-sm font-bold mt-1">
                  <span className="text-primary-retro">OPTIMAL COEFFICIENT:</span>
                  <span className="text-secondary-fixed">{calculatedSens.toFixed(2)}x</span>
                </div>
              </div>

              <p className="text-[11px] text-outline-retro leading-relaxed">
                Applying this calibration coefficient scales the pointing sensitivity of your vector paddle device automatically inside 3D space to match physical precision.
              </p>
            </div>

            <div className="flex justify-center gap-3">
              <button
                onClick={startCalibration}
                className="px-4 py-2 border border-surface-container-highest text-outline-retro hover:border-primary-retro hover:text-primary-retro text-xs uppercase"
              >
                Recalibrate
              </button>
              <button
                onClick={applyMultiplier}
                className="px-6 py-3 bg-secondary-fixed-dim text-on-secondary-fixed font-bold text-xs hover:bg-secondary-fixed uppercase"
              >
                APPLY COEFFICIENT
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
