/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  onHelpClick: () => void;
  onSettingsClick: () => void;
}

export default function Header({
  currentView,
  setView,
  onHelpClick,
  onSettingsClick
}: HeaderProps) {
  const getHeaderTitle = () => {
    switch (currentView) {
      case 'game':
        return 'PONG 3D';
      case 'high-scores':
        return 'OS_LEADERBOARD';
      case 'mouse-calibration':
        return 'COORDINATE CALIBRATION';
      default:
        return 'PONG 3D';
    }
  };

  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 bg-background-retro border-b-2 border-primary-retro z-30 shadow-[0_2px_10px_rgba(0,0,0,0.8)] font-space">
      <div className="flex justify-between items-center w-full px-4 md:px-8 py-4">
        {/* Active Title */}
        <div className="flex items-center gap-3">
          {/* Mobile hamburger equivalent or simple text indicator which selects views */}
          <div className="md:hidden flex items-center gap-2 mr-2">
            <button
              onClick={() => setView(currentView === 'game' ? 'high-scores' : currentView === 'high-scores' ? 'mouse-calibration' : 'game')}
              className="p-1.5 border border-primary-retro text-primary-retro active:bg-primary-retro active:text-background-retro"
              title="Switch View"
            >
              <span className="material-symbols-outlined select-none text-[18px]">menu</span>
            </button>
          </div>
          <div className="font-bold text-lg md:text-2xl text-primary-retro tracking-tight select-none">
            {getHeaderTitle()}
          </div>
        </div>

        {/* Quick actions */}
        <div className="flex items-center gap-3">
          {/* Mobile Quick match back button */}
          {currentView !== 'game' && (
            <button
              onClick={() => setView('game')}
              className="hidden sm:flex text-[11px] font-mono border border-primary-retro px-2 py-1 text-primary-retro items-center gap-1 hover:bg-primary-retro hover:text-background-retro uppercase"
            >
              <span className="material-symbols-outlined text-sm">home</span>
              <span>Back to Match</span>
            </button>
          )}

          {/* Help Action */}
          <button
            onClick={onHelpClick}
            className="material-symbols-outlined text-primary-retro border border-transparent hover:border-primary-retro hover:bg-surface-container p-1 cursor-pointer transition-all select-none"
            title="Help"
          >
            help
          </button>

          {/* Settings Action */}
          <button
            onClick={onSettingsClick}
            className="material-symbols-outlined text-primary-retro border border-transparent hover:border-primary-retro hover:bg-surface-container p-1 cursor-pointer transition-all select-none"
            title="Settings"
          >
            settings
          </button>
        </div>
      </div>

      {/* Mobile-only view list banner */}
      <div className="md:hidden flex border-t border-surface-container-highest bg-surface-container-lowest divide-x divide-surface-container-highest text-[10px] font-mono justify-around">
        <button
          onClick={() => setView('game')}
          className={`flex-1 py-1.5 font-bold uppercase ${currentView === 'game' ? 'text-secondary-fixed-dim bg-surface-container-low' : 'text-outline-retro'}`}
        >
          Match
        </button>
        <button
          onClick={() => setView('high-scores')}
          className={`flex-1 py-1.5 font-bold uppercase ${currentView === 'high-scores' ? 'text-secondary-fixed-dim bg-surface-container-low' : 'text-outline-retro'}`}
        >
          Scores
        </button>
        <button
          onClick={() => setView('mouse-calibration')}
          className={`flex-1 py-1.5 font-bold uppercase ${currentView === 'mouse-calibration' ? 'text-secondary-fixed-dim bg-surface-container-low' : 'text-outline-retro'}`}
        >
          Calibrate
        </button>
      </div>
    </header>
  );
}
