/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface HelpDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HelpDialog({ isOpen, onClose }: HelpDialogProps) {
  if (!isOpen) return null;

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
          <span className="material-symbols-outlined text-secondary-fixed-dim">help_outline</span>
          OPERATIONAL DIRECTIVE // PONG 3D
        </h2>

        <div className="space-y-4 my-2 text-xs text-outline-retro max-h-[70vh] overflow-y-auto pr-1">
          {/* Rules Section */}
          <div className="space-y-2">
            <span className="font-bold text-primary-retro uppercase tracking-wider block border-l-2 border-secondary-fixed-dim pl-2">
              1. BASIC MECHANICS
            </span>
            <p className="leading-relaxed">
              Launch the ball by pressing <span className="text-secondary-fixed font-bold">INITIATE POV</span>. You take commands from behind your 3D vector paddle. Your objective is to bounce the ball past the CPU computer opponent while preventing the ball from escaping behind your own vector boundary.
            </p>
          </div>

          {/* Controls Section */}
          <div className="space-y-2">
            <span className="font-bold text-primary-retro uppercase tracking-wider block border-l-2 border-secondary-fixed-dim pl-2">
              2. CONTROLS & COORDINATES
            </span>
            <div className="bg-surface-container-lowest p-3 border border-surface-container-high space-y-1.5 leading-relaxed">
              <div className="flex justify-between border-b border-surface-container-highest pb-1">
                <span className="text-primary-retro font-bold">MOUSE MOTION</span>
                <span className="text-secondary-fixed">[X, Y] GRID POSITION</span>
              </div>
              <p className="text-[11px] mt-1 text-outline-retro">
                As you move your pointing mouse inside the viewport screen, your translucent circular paddle will mimic your positions inside 3D space. 
              </p>
              <p className="text-[11px] text-outline-retro">
                <strong className="text-primary-retro">Mobile Option:</strong> Tap and drag your finger on the display to reposition the paddle.
              </p>
            </div>
          </div>

          {/* Physics Section */}
          <div className="space-y-2">
            <span className="font-bold text-primary-retro uppercase tracking-wider block border-l-2 border-secondary-fixed-dim pl-2">
              3. BALL ROTATIONAL MOMENTUM
            </span>
            <p className="leading-relaxed">
              When striking the ball, you can apply <span className="text-primary-retro font-bold">SPIN-ANGLE momentum</span> by hitting the ball while your paddle is moving actively. Striking the ball near the edges of your circular paddle will produce sharp deflection angles.
            </p>
            <p className="leading-relaxed text-[11px]">
              The CPU computer mimics these calculations based on the chosen CPU acceleration level (Easy, Medium, Hard, or Nightmare).
            </p>
          </div>

          {/* Tips Section */}
          <div className="space-y-2">
            <span className="font-bold text-primary-retro uppercase tracking-wider block border-l-2 border-secondary-fixed-dim pl-2">
              4. FLUIDITY RECALIBRATION
            </span>
            <p className="leading-relaxed">
              If your mouse feels unstable or out of sync, trigger <span className="text-secondary-fixed font-bold">CALIBRATE MOUSE</span> in the sidebar menu. Complete the brief clicking calibration sequence to optimize your fluid hand-to-cursor scaling ratio.
            </p>
          </div>
        </div>

        <div className="border-t border-surface-container-highest pt-3 mt-4 text-[9px] text-outline-retro text-right">
          INTELLIGENT TELEMETRY V1.972 // OK
        </div>
      </div>
    </div>
  );
}
