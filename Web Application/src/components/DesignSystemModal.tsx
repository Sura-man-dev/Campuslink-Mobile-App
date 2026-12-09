import React, { useState } from 'react';
import { Check, Compass, Copy, ShoppingBag, Smartphone, Users, X } from 'lucide-react';
import { CampusDesignTokens, REACT_NATIVE_THEME_SNIPPET } from '../theme/tokens';
import { WorkspaceMode } from '../types/campus';
import { BrandLogo } from './BrandLogo';

interface DesignSystemModalProps {
  open: boolean;
  onClose: () => void;
}

export const DesignSystemModal: React.FC<DesignSystemModalProps> = ({ open, onClose }) => {
  const [mobilePreviewMode, setMobilePreviewMode] = useState<WorkspaceMode>('social');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(REACT_NATIVE_THEME_SNIPPET).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Unified React Web and React Native Design System"
      className="fixed inset-0 z-50 bg-black/60 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-white dark:bg-zinc-950 rounded-[4px] max-w-5xl w-full max-h-[90vh] border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl flex flex-col text-zinc-950 dark:text-zinc-100">
        <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Smartphone className="w-5 h-5 text-zinc-950 dark:text-white" aria-hidden="true" />
            <div>
              <h2 className="font-display font-bold text-lg text-zinc-950 dark:text-white">
                Unified Web &amp; React Native Design System
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                Shared monochrome tokens across Social, Marketplace, and Lost &amp; Found
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close design system modal"
            className="p-2 rounded-[3px] text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 flex flex-col items-center">
            <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-3">
              Interactive React Native Mobile Screen Preview
            </p>
            <div className="w-[300px] h-[580px] rounded-[36px] border-[6px] border-zinc-800 dark:border-zinc-700 bg-black overflow-hidden flex flex-col justify-between shadow-2xl text-white">
              <div className="bg-black border-b border-zinc-800 px-4 h-12 flex items-center justify-between text-white">
                <span className="text-[11px] font-mono font-semibold text-zinc-400">AAU</span>
                <BrandLogo size="sm" />
                <span className="w-6 h-6 rounded-[3px] bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">
                  ST
                </span>
              </div>

              <div className="flex-1 p-3.5 overflow-y-auto space-y-2.5 bg-black">
                {mobilePreviewMode === 'social' && (
                  <>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[3px] p-3">
                      <p className="text-[11px] text-zinc-400 font-bold">AAU · Internships</p>
                      <p className="text-xs font-bold text-white mt-1">
                        Safaricom &amp; Chapa Career Fair Today
                      </p>
                      <p className="text-[11px] text-zinc-400 mt-1">
                        6 Kilo Courtyard booths open until 4:30 PM.
                      </p>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[3px] p-3">
                      <p className="text-[11px] text-zinc-400 font-bold">ASTU · Video Reel</p>
                      <p className="text-xs font-bold text-white mt-1">
                        AgriTech Drone Flight Test (0:18)
                      </p>
                      <p className="text-[11px] text-zinc-400 mt-1">
                        ESP32 telemetry live demo at ICT Block.
                      </p>
                    </div>
                  </>
                )}

                {mobilePreviewMode === 'marketplace' && (
                  <>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[3px] p-3">
                      <p className="text-[11px] text-zinc-400">Verified Shop · AAU</p>
                      <p className="text-xs font-bold text-white mt-0.5">
                        HP EliteBook 840 G7 (3D Multi-Angle)
                      </p>
                      <p className="font-mono text-xs font-bold text-white mt-1.5">
                        42,500 ETB
                      </p>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[3px] p-3">
                      <p className="text-[11px] text-zinc-400">Student Seller · AAU</p>
                      <p className="text-xs font-bold text-white mt-0.5">
                        Engineering Textbook Bundle + TI-84
                      </p>
                      <p className="font-mono text-xs font-bold text-white mt-1.5">
                        4,800 ETB
                      </p>
                    </div>
                  </>
                )}

                {mobilePreviewMode === 'lostfound' && (
                  <>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[3px] p-3">
                      <p className="text-[11px] font-semibold text-zinc-300">Found · Main Library</p>
                      <p className="text-xs font-bold text-white mt-0.5">
                        AAU Student ID &amp; Dorm Key B12
                      </p>
                      <p className="font-mono text-[11px] text-zinc-400 mt-1">Code: AAU-482</p>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-[3px] p-3">
                      <p className="text-[11px] font-semibold text-zinc-400">Lost · Engineering Block</p>
                      <p className="text-xs font-bold text-white mt-0.5">
                        Casio fx-991EX Calculator
                      </p>
                      <p className="text-[11px] text-zinc-400 mt-1">Reward: 300 ETB</p>
                    </div>
                  </>
                )}
              </div>

              <div className="bg-black border-t border-zinc-800 h-14 px-2 grid grid-cols-3 items-center">
                <button
                  type="button"
                  onClick={() => setMobilePreviewMode('social')}
                  className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                    mobilePreviewMode === 'social' ? 'text-blue-400 font-semibold' : 'text-zinc-500'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span className="text-[10px]">Social</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMobilePreviewMode('marketplace')}
                  className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                    mobilePreviewMode === 'marketplace'
                      ? 'text-blue-400 font-semibold'
                      : 'text-zinc-500'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span className="text-[10px]">Market</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMobilePreviewMode('lostfound')}
                  className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                    mobilePreviewMode === 'lostfound'
                      ? 'text-blue-400 font-semibold'
                      : 'text-zinc-500'
                  }`}
                >
                  <Compass className="w-4 h-4" />
                  <span className="text-[10px]">Lost/Found</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <h3 className="font-display font-bold text-base text-zinc-950 dark:text-white mb-3">
                CampusLink Brand &amp; Surface Tokens
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { name: 'Brand Blue', hex: CampusDesignTokens.colors.accentPrimary },
                  { name: 'Canvas Black', hex: CampusDesignTokens.colors.canvas },
                  { name: 'Surface Elevated', hex: CampusDesignTokens.colors.surface },
                  { name: 'Ink Primary', hex: CampusDesignTokens.colors.inkPrimary },
                  { name: 'Hairline Border', hex: CampusDesignTokens.colors.border },
                  { name: 'Muted Zinc', hex: CampusDesignTokens.colors.inkMuted },
                ].map((swatch) => (
                  <div
                    key={swatch.name}
                    className="bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-[3px] p-2.5 flex items-center gap-2.5"
                  >
                    <span
                      className="w-8 h-8 rounded-[3px] border border-zinc-300 dark:border-zinc-700 shrink-0"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-zinc-950 dark:text-white truncate">
                        {swatch.name}
                      </p>
                      <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                        {swatch.hex}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display font-bold text-base text-zinc-950 dark:text-white">
                  React Native Shared Theme (`src/theme/tokens.ts`)
                </h3>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-[3px] cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy Theme'}</span>
                </button>
              </div>
              <pre className="p-4 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-[3px] text-xs font-mono overflow-x-auto leading-relaxed">
                {REACT_NATIVE_THEME_SNIPPET}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
