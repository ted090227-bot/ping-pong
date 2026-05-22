/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AppView, GameSettings } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import GameCanvas from './components/GameCanvas';
import HighScoreBoard from './components/HighScoreBoard';
import MouseCalibration from './components/MouseCalibration';
import HelpDialog from './components/HelpDialog';
import SettingsDialog from './components/SettingsDialog';

export default function App() {
  const [currentView, setView] = useState<AppView>('game');
  
  // Custom Settings matching specifications
  const [settings, setSettings] = useState<GameSettings>({
    difficulty: 'medium',
    soundEnabled: true,
    crtEnabled: true,
    dynamicCamera: true,
    mouseSensitivity: 1.0,
    winningScore: 11
  });

  // Modal Dialog hooks
  const [helpOpen, setHelpOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Score states for Sidebar Display integration
  const [liveScores, setLiveScores] = useState({ player: 0, cpu: 0 });

  const handleScoreOffset = (player: number, cpu: number) => {
    setLiveScores({ player, cpu });
  };

  const applyCalibratedSensitivity = (multiplier: number) => {
    setSettings((prev) => ({ ...prev, mouseSensitivity: multiplier }));
    setView('game');
  };

  return (
    <div className="bg-background-retro text-primary-retro min-h-screen flex overflow-hidden font-mono select-none">
      {/* Global CRT scanning lines if requested */}
      {settings.crtEnabled && (
        <>
          <div className="crt-overlay" />
          <div className="scanline-effect" />
        </>
      )}

      {/* Main OS Navigation layout */}
      <Sidebar
        currentView={currentView}
        setView={setView}
        playerScore={liveScores.player}
        cpuScore={liveScores.cpu}
        isGameActive={currentView === 'game'}
      />

      {/* Main viewport Container */}
      <main className="flex-grow md:ml-64 relative flex flex-col items-center justify-center min-h-screen">
        
        {/* Dynamic header pane */}
        <Header
          currentView={currentView}
          setView={setView}
          onHelpClick={() => setHelpOpen(true)}
          onSettingsClick={() => setSettingsOpen(true)}
        />

        {/* Dynamic Content Switching pane */}
        <div className="w-full h-full flex items-center justify-center py-20 px-4">
          {currentView === 'game' && (
            <GameCanvas
              settings={settings}
              onScoreChange={handleScoreOffset}
              isSidebarOpen={true}
            />
          )}

          {currentView === 'high-scores' && (
            <HighScoreBoard
              onBackToMatch={() => setView('game')}
            />
          )}

          {currentView === 'mouse-calibration' && (
            <MouseCalibration
              currentSensitivity={settings.mouseSensitivity}
              onApplyCalibration={applyCalibratedSensitivity}
              onCancel={() => setView('game')}
            />
          )}
        </div>

        {/* Global Footer metadata section */}
        <footer className="fixed bottom-0 right-0 left-0 md:left-64 bg-background-retro border-t-2 border-primary-retro py-3 px-4 md:px-8 flex flex-col sm:flex-row justify-between items-center z-30 select-none text-[10px]">
          <div className="font-mono text-outline-retro uppercase tracking-wider">
            © 1972 ATARI REVIVAL // 3D-ENG V1.0
          </div>
          <div className="flex gap-4 mt-1 sm:mt-0 font-mono text-[9px] text-outline-retro tracking-widest uppercase">
            <button onClick={() => setHelpOpen(true)} className="hover:text-primary-retro transition-colors cursor-pointer">[DIAGNOSTICS]</button>
            <button onClick={() => setSettingsOpen(true)} className="hover:text-primary-retro transition-colors cursor-pointer">[PROTOCOL]</button>
          </div>
        </footer>
      </main>

      {/* Overlays / Dialog Modals */}
      <HelpDialog
        isOpen={helpOpen}
        onClose={() => setHelpOpen(false)}
      />

      <SettingsDialog
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        setSettings={setSettings}
      />
    </div>
  );
}
