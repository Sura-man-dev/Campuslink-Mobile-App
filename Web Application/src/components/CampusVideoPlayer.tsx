import React, { useEffect, useRef, useState } from 'react';
import { Eye, Film, Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { SampleVideoPreset } from '../types/campus';

interface CampusVideoPlayerProps {
  mediaUrl?: string;
  videoPreset?: SampleVideoPreset;
  durationSec?: number;
  viewsCount?: number;
  caption?: string;
  onOpenDetail?: () => void;
}

const PRESET_META: Record<
  SampleVideoPreset,
  { badge: string; headline: string; location: string; telemetry: string }
> = {
  'robotics-drone': {
    badge: 'X VIDEO · 1080P',
    headline: 'ASTU AgriTech Sensor & Autonomous Drone Flight',
    location: 'ICT Block · Telemetry Link Active',
    telemetry: 'ALT 14.2m · SOIL 68% · ESP32 42ms',
  },
  'campus-shuttle': {
    badge: 'X VIDEO · REEL',
    headline: 'Jimma Main Campus Evening Shuttle Loop',
    location: 'Main Gate -> Health Sciences Complex',
    telemetry: 'NEXT SHUTTLE 4 MIN · LOOP ACTIVE',
  },
  'career-expo': {
    badge: 'X VIDEO · LIVE CLIP',
    headline: 'AAU 6 Kilo Summer Internship Expo Floor',
    location: 'Mandela Hall Courtyard · Booths 1–24',
    telemetry: 'RECRUITING · CHAPA · SAFARICOM · ETHIO',
  },
};

function formatTime(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const CampusVideoPlayer: React.FC<CampusVideoPlayerProps> = ({
  mediaUrl,
  videoPreset = 'robotics-drone',
  durationSec = 18,
  viewsCount = 2400,
  caption,
  onOpenDetail,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(durationSec);

  const isRealVideo = Boolean(mediaUrl);
  const presetInfo = PRESET_META[videoPreset] ?? PRESET_META['robotics-drone'];

  // Real <video> sync
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !isRealVideo) return;

    const handleTime = () => setCurrentTime(vid.currentTime || 0);
    const handleMeta = () => {
      if (Number.isFinite(vid.duration) && vid.duration > 0) {
        setVideoDuration(vid.duration);
      }
    };
    const handleEnded = () => setIsPlaying(false);

    vid.addEventListener('timeupdate', handleTime);
    vid.addEventListener('loadedmetadata', handleMeta);
    vid.addEventListener('ended', handleEnded);
    return () => {
      vid.removeEventListener('timeupdate', handleTime);
      vid.removeEventListener('loadedmetadata', handleMeta);
      vid.removeEventListener('ended', handleEnded);
    };
  }, [isRealVideo, mediaUrl]);

  // Preset animated canvas video loop (always reliable offline & in browser checks)
  useEffect(() => {
    if (isRealVideo) return;
    let rafId = 0;
    let lastTs = performance.now();

    const drawFrame = (timeSec: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, w, h);

      // Subtle architectural grid
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 48) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      if (videoPreset === 'robotics-drone') {
        // Flight trajectory curve + pulsing telemetry nodes
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let px = 40; px <= w - 40; px += 12) {
          const py =
            h * 0.54 +
            Math.sin(px * 0.015 + timeSec * 1.4) * 58 +
            Math.cos(px * 0.008 - timeSec) * 18;
          if (px === 40) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Moving sensor drone reticle
        const droneX = 120 + ((timeSec * 85) % (w - 240));
        const droneY =
          h * 0.54 +
          Math.sin(droneX * 0.015 + timeSec * 1.4) * 58 +
          Math.cos(droneX * 0.008 - timeSec) * 18;

        const pulse = 18 + Math.sin(timeSec * 5) * 5;
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(droneX, droneY, pulse, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(droneX, droneY, 6, 0, Math.PI * 2);
        ctx.fill();

        // Crosshair lines
        ctx.strokeStyle = 'rgba(255,255,255,0.25)';
        ctx.beginPath();
        ctx.moveTo(droneX - 28, droneY);
        ctx.lineTo(droneX + 28, droneY);
        ctx.moveTo(droneX, droneY - 28);
        ctx.lineTo(droneX, droneY + 28);
        ctx.stroke();

        // Soil humidity waveform bars at bottom left
        for (let i = 0; i < 14; i++) {
          const barH = 14 + Math.abs(Math.sin(timeSec * 2.5 + i * 0.6)) * 42;
          ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.28)';
          ctx.fillRect(42 + i * 16, h - 54 - barH, 9, barH);
        }
      } else if (videoPreset === 'campus-shuttle') {
        // Campus loop route & animated shuttle marker
        ctx.strokeStyle = 'rgba(255,255,255,0.25)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(120, 120, w - 240, h - 240, 64);
        ctx.stroke();

        const progress = (timeSec * 0.16) % 1;
        const rectW = w - 240;
        const rectH = h - 240;
        const perim = 2 * (rectW + rectH);
        const dist = progress * perim;
        let sx = 120;
        let sy = 120;
        if (dist < rectW) {
          sx = 120 + dist;
          sy = 120;
        } else if (dist < rectW + rectH) {
          sx = 120 + rectW;
          sy = 120 + (dist - rectW);
        } else if (dist < 2 * rectW + rectH) {
          sx = 120 + rectW - (dist - (rectW + rectH));
          sy = 120 + rectH;
        } else {
          sx = 120;
          sy = 120 + rectH - (dist - (2 * rectW + rectH));
        }

        // Shuttle glow & marker
        ctx.fillStyle = 'rgba(255,255,255,0.25)';
        ctx.beginPath();
        ctx.arc(sx, sy, 20, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(sx - 12, sy - 7, 24, 14);

        // Campus stops
        const stops = [
          { x: 180, y: 120, label: 'MAIN GATE' },
          { x: w - 220, y: 120, label: 'LIBRARY' },
          { x: w - 220, y: h - 120, label: 'HEALTH LAB' },
          { x: 180, y: h - 120, label: 'DORMS B12' },
        ];
        ctx.font = 'bold 12px monospace';
        stops.forEach((st) => {
          ctx.fillStyle = '#18181B';
          ctx.fillRect(st.x - 4, st.y - 4, 8, 8);
          ctx.strokeStyle = '#FFFFFF';
          ctx.strokeRect(st.x - 4, st.y - 4, 8, 8);
          ctx.fillStyle = 'rgba(255,255,255,0.75)';
          ctx.fillText(st.label, st.x - 30, st.y - 14);
        });
      } else {
        // Career Expo animated equalizer & spotlights
        for (let i = 0; i < 24; i++) {
          const bh = 28 + Math.abs(Math.sin(timeSec * 3 + i * 0.45)) * 120;
          ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.2)';
          ctx.fillRect(72 + i * 32, h * 0.68 - bh, 18, bh);
        }
      }

      // Camera viewfinder corners
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 2;
      const m = 24;
      const c = 20;
      ctx.beginPath();
      ctx.moveTo(m, m + c);
      ctx.lineTo(m, m);
      ctx.lineTo(m + c, m);
      ctx.moveTo(w - m - c, m);
      ctx.lineTo(w - m, m);
      ctx.lineTo(w - m, m + c);
      ctx.moveTo(m, h - m - c);
      ctx.lineTo(m, h - m);
      ctx.lineTo(m + c, h - m);
      ctx.moveTo(w - m - c, h - m);
      ctx.lineTo(w - m, h - m);
      ctx.lineTo(w - m, h - m - c);
      ctx.stroke();

      // Overlay typography inside canvas frame (clear of top badges and bottom scrubber)
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(presetInfo.headline, 44, 114);
      ctx.fillStyle = 'rgba(255,255,255,0.72)';
      ctx.font = '13px monospace';
      ctx.fillText(presetInfo.location, 44, 138);
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.font = '12px monospace';
      ctx.fillText(presetInfo.telemetry, 44, h - 94);
    };

    // Initial render
    drawFrame(currentTime);

    if (!isPlaying) return;

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;
      setCurrentTime((prev) => {
        const next = prev + dt;
        const wrapped = next >= videoDuration ? 0 : next;
        drawFrame(wrapped);
        return wrapped;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isRealVideo, isPlaying, videoPreset, videoDuration, presetInfo, currentTime]);

  const togglePlay = () => {
    if (isRealVideo && videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
    if (videoRef.current) {
      videoRef.current.currentTime = val;
    }
  };

  return (
    <div className="bg-black border-y border-zinc-800 select-none">
      <div className="relative aspect-video w-full bg-black overflow-hidden">
        {isRealVideo ? (
          <video
            ref={videoRef}
            src={mediaUrl}
            muted={isMuted}
            playsInline
            onClick={togglePlay}
            className="w-full h-full object-contain bg-black cursor-pointer"
          />
        ) : (
          <canvas
            ref={canvasRef}
            width={880}
            height={495}
            onClick={togglePlay}
            className="w-full h-full object-cover cursor-pointer block"
          />
        )}

        {/* Top-left X-style live/video badge */}
        <div className="absolute top-3 left-3 flex items-center gap-2 pointer-events-none">
          <span className="px-2 py-0.5 bg-black/85 border border-zinc-700 text-white text-[10px] font-mono font-bold rounded-[2px] inline-flex items-center gap-1">
            <Film className="w-3 h-3" aria-hidden="true" />
            <span>{isRealVideo ? 'UPLOADED VIDEO' : presetInfo.badge}</span>
          </span>
          <span className="px-2 py-0.5 bg-black/85 border border-zinc-800 text-zinc-300 text-[10px] font-mono rounded-[2px] inline-flex items-center gap-1 tabular-nums">
            <Eye className="w-3 h-3" aria-hidden="true" />
            <span>{viewsCount.toLocaleString()} views</span>
          </span>
        </div>

        {/* Center Play Overlay when paused */}
        {!isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Play campus video"
            className="absolute inset-0 m-auto w-14 h-14 rounded-[4px] bg-blue-600 text-white hover:bg-blue-700 flex items-center justify-center shadow-2xl transition-transform hover:scale-105 cursor-pointer"
          >
            <Play className="w-6 h-6 fill-white ml-0.5" aria-hidden="true" />
          </button>
        )}

        {/* X-style Bottom Controls Scrubber */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/85 to-transparent px-3 pt-6 pb-2.5 space-y-1.5">
          <input
            type="range"
            min={0}
            max={Math.max(1, videoDuration)}
            step={0.1}
            value={Math.min(currentTime, videoDuration)}
            onChange={handleScrub}
            aria-label="Seek video timeline"
            className="w-full h-1 accent-blue-600 cursor-pointer bg-zinc-700"
          />

          <div className="flex items-center justify-between gap-2 text-xs text-white">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="p-1.5 rounded-[2px] hover:bg-zinc-800 cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-white" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4 fill-white" aria-hidden="true" />
                )}
              </button>
              <span className="font-mono text-[11px] tabular-nums text-zinc-200">
                {formatTime(currentTime)} / {formatTime(videoDuration)}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="p-1.5 rounded-[2px] hover:bg-zinc-800 cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-zinc-300" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4 text-white" aria-hidden="true" />
                )}
              </button>
              {onOpenDetail && (
                <button
                  type="button"
                  onClick={onOpenDetail}
                  aria-label="Open full post view"
                  className="p-1.5 rounded-[2px] hover:bg-zinc-800 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-zinc-300" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {caption && (
        <p className="px-4 py-2 text-xs text-zinc-400 bg-zinc-950 border-t border-zinc-800">
          {caption}
        </p>
      )}
    </div>
  );
};
