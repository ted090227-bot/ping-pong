/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  cpuScore: number;
  playerScore: number;
  isGameActive: boolean;
}

export default function Sidebar({
  currentView,
  setView,
  cpuScore,
  playerScore,
  isGameActive
}: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-full z-40 flex flex-col bg-surface-container-lowest border-r-2 border-primary-retro w-64 hidden md:flex font-mono">
      {/* OS Branding logo */}
      <div className="p-4 mb-6 border-b border-surface-container-highest">
        <h1 className="font-space text-2xl font-bold tracking-tight text-secondary-fixed-dim">
          PONG_OS
        </h1>
        <p className="font-courier text-[10px] text-outline-retro tracking-widest font-bold">
          V.1972 (3D-MOD)
        </p>
      </div>

      {/* Main OS Navigation */}
      <nav className="flex-grow">
        <ul className="space-y-1 px-2">
          <li>
            <button
              onClick={() => setView('game')}
              className={`w-full text-left font-bold px-3 py-3 flex items-center gap-3 transition-colors ${
                currentView === 'game'
                  ? 'bg-primary-retro text-background-retro'
                  : 'text-primary-retro hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined select-none">sports_esports</span>
              <span className="font-space font-medium text-xs tracking-wide uppercase">QUICK MATCH</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => setView('high-scores')}
              className={`w-full text-left font-bold px-3 py-3 flex items-center gap-3 transition-colors ${
                currentView === 'high-scores'
                  ? 'bg-primary-retro text-background-retro'
                  : 'text-primary-retro hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined select-none">workspace_premium</span>
              <span className="font-space font-medium text-xs tracking-wide uppercase">HIGH SCORES</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => setView('mouse-calibration')}
              className={`w-full text-left font-bold px-3 py-3 flex items-center gap-3 transition-colors ${
                currentView === 'mouse-calibration'
                  ? 'bg-primary-retro text-background-retro'
                  : 'text-primary-retro hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined select-none">mouse</span>
              <span className="font-space font-medium text-xs tracking-wide uppercase">CALIBRATE MOUSE</span>
            </button>
          </li>
        </ul>
      </nav>

      {/* Sub-pane live stats for retro aesthetics */}
      <div className="p-4 border-t border-surface-container-highest bg-surface-container-lowest text-xs text-outline-retro space-y-3 font-mono">
        {isGameActive && (
          <div className="bg-surface-container-low p-2 border border-surface-container-high space-y-1">
            <span className="font-courier text-[10px] tracking-wider text-outline-retro uppercase font-bold">
              SESSION DISPATCH
            </span>
            <div className="flex justify-between items-center text-primary-retro">
              <span>PLAYER:</span>
              <span className="font-bold font-space text-[13px]">{playerScore}</span>
            </div>
            <div className="flex justify-between items-center text-primary-retro">
              <span>CPU COMP:</span>
              <span className="font-bold font-space text-[13px] text-tertiary-retro">{cpuScore}</span>
            </div>
          </div>
        )}

        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 bg-secondary-fixed-dim rounded-none blink animate-pulse" />
            <span className="font-courier text-[10px] font-bold text-secondary-fixed-dim uppercase tracking-wider">
              3D GL-PIPELINE ACTIVE
            </span>
          </div>
          <p className="font-courier text-[10px] text-outline-retro uppercase tracking-wider">
            VRAM: 4MB (EMULATED)
          </p>
        </div>

        <div className="text-[10px] font-courier text-outline-retro leading-relaxed">
          BUFFER_SIZE: 1048KB<br />
          COORDINATOR: MATXX_02
        </div>
      </div>
    </aside>
  );
}
