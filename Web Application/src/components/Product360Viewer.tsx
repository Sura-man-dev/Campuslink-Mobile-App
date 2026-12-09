import React, { useEffect, useRef, useState } from 'react';
import { MoveHorizontal, Pause, Play, Rotate3d, ZoomIn, ZoomOut } from 'lucide-react';
import { ProductAngleImage } from '../types/campus';

interface Product360ViewerProps {
  title: string;
  angles: ProductAngleImage[];
  fallbackImage?: string;
}

export const Product360Viewer: React.FC<Product360ViewerProps> = ({
  title,
  angles,
  fallbackImage,
}) => {
  const normalizedAngles: ProductAngleImage[] =
    angles.length > 0
      ? angles
      : fallbackImage
      ? [{ label: 'Primary View', url: fallbackImage }]
      : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [inspect3D, setInspect3D] = useState(false);
  const [autoSpin, setAutoSpin] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [yawDeg, setYawDeg] = useState(0);
  const [pitchDeg, setPitchDeg] = useState(0);

  const draggingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    setActiveIndex(0);
    setYawDeg(0);
    setPitchDeg(0);
    setAutoSpin(false);
    setInspect3D(false);
    setZoomed(false);
  }, [title]);

  useEffect(() => {
    if (!autoSpin) return;
    setInspect3D(true);
    const id = window.setInterval(() => {
      setYawDeg((prev) => {
        const next = (prev + 4) % 360;
        if (normalizedAngles.length > 1) {
          const idx = Math.floor((next / 360) * normalizedAngles.length) % normalizedAngles.length;
          setActiveIndex(idx);
        }
        return next;
      });
    }, 60);
    return () => window.clearInterval(id);
  }, [autoSpin, normalizedAngles.length]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!inspect3D) return;
    draggingRef.current = true;
    setAutoSpin(false);
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!inspect3D || !draggingRef.current) return;
    const dx = e.clientX - lastPosRef.current.x;
    const dy = e.clientY - lastPosRef.current.y;
    lastPosRef.current = { x: e.clientX, y: e.clientY };

    setYawDeg((prev) => {
      const next = (prev + dx * 0.9 + 360) % 360;
      if (normalizedAngles.length > 1) {
        const idx = Math.floor((next / 360) * normalizedAngles.length) % normalizedAngles.length;
        setActiveIndex(idx);
      }
      return next;
    });
    setPitchDeg((prev) => Math.max(-18, Math.min(18, prev - dy * 0.35)));
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const currentAngle = normalizedAngles[activeIndex] ?? normalizedAngles[0];
  const signedRotateY = yawDeg > 180 ? yawDeg - 360 : yawDeg;
  const clampedDisplayRotateY = Math.max(-28, Math.min(28, signedRotateY * 0.25));

  return (
    <div className="space-y-3">
      {/* Main Inspection Viewport */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative aspect-[4/3] w-full bg-black border border-zinc-800 rounded-[4px] overflow-hidden select-none ${
          inspect3D ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
        style={{ perspective: '950px' }}
      >
        {currentAngle ? (
          <img
            src={currentAngle.url}
            alt={`${title} — ${currentAngle.label}`}
            referrerPolicy="no-referrer"
            draggable={false}
            style={{
              transform: inspect3D
                ? `rotateY(${clampedDisplayRotateY}deg) rotateX(${pitchDeg}deg) scale(${
                    zoomed ? 1.55 : 1.04
                  })`
                : `scale(${zoomed ? 1.55 : 1})`,
              transition: draggingRef.current ? 'none' : 'transform 220ms ease-out',
            }}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-zinc-500">
            No product image uploaded
          </div>
        )}

        {/* Top-left angle indicator */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 pointer-events-none">
          <span className="px-2.5 py-1 bg-black/85 border border-zinc-700 text-white text-[11px] font-mono rounded-[2px]">
            {currentAngle ? currentAngle.label : 'Overview'}
          </span>
          {inspect3D && (
            <span className="px-2 py-1 bg-blue-600 text-white text-[11px] font-mono font-bold rounded-[2px] inline-flex items-center gap-1">
              <MoveHorizontal className="w-3 h-3" aria-hidden="true" />
              <span>360° · {Math.round(yawDeg)}°</span>
            </span>
          )}
        </div>

        {/* Bottom Interactive Inspection Controls */}
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setInspect3D((prev) => !prev);
                if (inspect3D) {
                  setAutoSpin(false);
                  setYawDeg(0);
                  setPitchDeg(0);
                }
              }}
              aria-pressed={inspect3D}
              className={`px-2.5 py-1.5 text-[11px] font-bold rounded-[3px] border inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                inspect3D
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-black/90 text-white border-zinc-700 hover:border-blue-500'
              }`}
            >
              <Rotate3d className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{inspect3D ? '3D Inspect On' : '3D / 360° View'}</span>
            </button>

            {normalizedAngles.length > 1 && (
              <button
                type="button"
                onClick={() => setAutoSpin((prev) => !prev)}
                className="px-2.5 py-1.5 text-[11px] font-semibold rounded-[3px] bg-black/90 text-white border border-zinc-700 hover:border-white inline-flex items-center gap-1 cursor-pointer"
              >
                {autoSpin ? (
                  <>
                    <Pause className="w-3 h-3" aria-hidden="true" />
                    <span>Pause Spin</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" aria-hidden="true" />
                    <span>Auto Rotate</span>
                  </>
                )}
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setZoomed((prev) => !prev)}
            aria-pressed={zoomed}
            className="px-2.5 py-1.5 text-[11px] font-semibold rounded-[3px] bg-black/90 text-white border border-zinc-700 hover:border-white inline-flex items-center gap-1 cursor-pointer"
          >
            {zoomed ? (
              <>
                <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>1x</span>
              </>
            ) : (
              <>
                <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Zoom 2x</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Multi-Angle Directional Selector Thumbnails */}
      {normalizedAngles.length > 1 && (
        <div className="grid grid-cols-3 gap-2">
          {normalizedAngles.map((angle, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`${angle.label}-${idx}`}
                type="button"
                onClick={() => {
                  setAutoSpin(false);
                  setActiveIndex(idx);
                  setYawDeg(Math.round((idx / normalizedAngles.length) * 360));
                }}
                className={`text-left rounded-[3px] border overflow-hidden cursor-pointer transition-colors ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50 dark:border-blue-500 dark:bg-blue-950/35'
                    : 'border-zinc-200 bg-white hover:border-blue-400 dark:border-zinc-800 dark:bg-black dark:hover:border-blue-600'
                }`}
              >
                <div className="aspect-[16/10] bg-zinc-100 dark:bg-zinc-950 overflow-hidden">
                  <img
                    src={angle.url}
                    alt={angle.label}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p
                  className={`px-2 py-1 text-[10px] font-semibold truncate ${
                    isSelected
                      ? 'text-zinc-950 dark:text-white'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  {angle.label}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
