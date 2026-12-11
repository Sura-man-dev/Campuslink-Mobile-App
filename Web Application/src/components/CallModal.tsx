import React, { useEffect, useState } from 'react';
import {
  MessageCircle,
  Mic,
  MicOff,
  PhoneOff,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ActiveCallSession } from '../types/campus';
import { UserAvatar } from './UserAvatar';

interface CallModalProps {
  call: ActiveCallSession | null;
  onEndCall: (call: ActiveCallSession, durationLabel: string) => void;
  onOpenChatFromCall: (call: ActiveCallSession) => void;
}

export const CallModal: React.FC<CallModalProps> = ({
  call,
  onEndCall,
  onOpenChatFromCall,
}) => {
  const [connected, setConnected] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speakerOn, setSpeakerOn] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(false);

  useEffect(() => {
    if (!call) return;
    setConnected(false);
    setSeconds(0);
    setMuted(false);
    setSpeakerOn(true);
    setVideoEnabled(call.callType === 'video');

    const ringTimer = window.setTimeout(() => {
      setConnected(true);
    }, 900);

    return () => window.clearTimeout(ringTimer);
  }, [call]);

  useEffect(() => {
    if (!call || !connected) return;
    const tick = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(tick);
  }, [call, connected]);

  if (!call) return null;

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  const durationLabel = `${mins}:${secs}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${videoEnabled ? 'Video' : 'Voice'} call with ${call.participantName}`}
      className="fixed inset-0 z-[60] bg-black/75 dark:bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] max-w-lg w-full overflow-hidden shadow-2xl text-zinc-950 dark:text-white">
        {/* Call Header */}
        <div className="px-5 py-3.5 bg-zinc-50 dark:bg-black border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
          <span className="text-xs font-mono font-bold text-zinc-950 dark:text-white uppercase tracking-wider">
            {videoEnabled ? 'CampusLink HD Video Call' : 'CampusLink Voice Call'}
          </span>
          <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400 tabular-nums">
            {connected ? `Connected · ${durationLabel}` : 'Ringing...'}
          </span>
        </div>

        {/* Video or Voice Stage */}
        <div
          className={`p-6 sm:p-8 flex flex-col items-center justify-center relative min-h-[300px] border-b border-zinc-200 dark:border-zinc-800 ${
            videoEnabled ? 'bg-black text-white' : 'bg-zinc-50 dark:bg-black'
          }`}
        >
          {videoEnabled ? (
            <>
              <div className="w-full aspect-video rounded-[4px] border border-zinc-800 bg-zinc-950 overflow-hidden relative flex flex-col items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.09)_0%,_transparent_65%)]" />
                <UserAvatar
                  src={call.participantAvatarUrl}
                  name={call.participantName}
                  size="xl"
                />
                <p className="font-display font-bold text-base text-white mt-3 relative">
                  {call.participantName}
                </p>
                <p className="text-xs text-zinc-400 mt-0.5 relative">
                  {call.participantUniversity}
                </p>

                <div className="absolute bottom-3 right-3 w-24 h-16 rounded-[3px] bg-black border border-zinc-700 flex items-center justify-center text-[10px] font-mono text-zinc-400">
                  YOU (CAM ON)
                </div>
              </div>
              <p className="text-xs text-zinc-400 mt-3 text-center">
                Topic: <span className="text-zinc-200">{call.contextTag}</span>
              </p>
            </>
          ) : (
            <div className="text-center space-y-3">
              <div className="inline-flex p-1.5 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950">
                <UserAvatar
                  src={call.participantAvatarUrl}
                  name={call.participantName}
                  size="xl"
                />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-zinc-950 dark:text-white">
                  {call.participantName}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {call.participantUniversity} · {call.contextTag}
                </p>
              </div>
              <p className="font-mono text-sm font-bold text-zinc-950 dark:text-white tabular-nums pt-1">
                {connected ? durationLabel : 'Calling CampusLink peer...'}
              </p>
            </div>
          )}
        </div>

        {/* Call Controls Bar */}
        <div className="p-5 bg-white dark:bg-zinc-950 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute microphone' : 'Mute microphone'}
            className={`px-3.5 py-2.5 rounded-[3px] border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              muted
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-zinc-100 dark:bg-black text-zinc-950 dark:text-white border-zinc-300 dark:border-zinc-700 hover:border-blue-600 dark:hover:border-blue-500'
            }`}
          >
            {muted ? (
              <MicOff className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Mic className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{muted ? 'Unmute' : 'Mute'}</span>
          </button>

          <button
            type="button"
            onClick={() => setVideoEnabled((v) => !v)}
            aria-label={videoEnabled ? 'Turn camera off' : 'Turn camera on'}
            className={`px-3.5 py-2.5 rounded-[3px] border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              videoEnabled
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-zinc-100 dark:bg-black text-zinc-950 dark:text-white border-zinc-300 dark:border-zinc-700 hover:border-blue-600 dark:hover:border-blue-500'
            }`}
          >
            {videoEnabled ? (
              <Video className="w-4 h-4" aria-hidden="true" />
            ) : (
              <VideoOff className="w-4 h-4" aria-hidden="true" />
            )}
            <span>Camera</span>
          </button>

          <button
            type="button"
            onClick={() => setSpeakerOn((s) => !s)}
            aria-label={speakerOn ? 'Mute speaker' : 'Enable speaker'}
            className="px-3.5 py-2.5 rounded-[3px] border text-xs font-semibold bg-zinc-100 dark:bg-black text-zinc-950 dark:text-white border-zinc-300 dark:border-zinc-700 hover:border-zinc-950 dark:hover:border-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            {speakerOn ? (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            )}
            <span>Speaker</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenChatFromCall(call)}
            className="px-3.5 py-2.5 rounded-[3px] border text-xs font-semibold bg-zinc-100 dark:bg-black text-zinc-950 dark:text-white border-zinc-300 dark:border-zinc-700 hover:border-zinc-950 dark:hover:border-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Chat</span>
          </button>

          <button
            type="button"
            onClick={() => onEndCall(call, connected ? durationLabel : '00:00')}
            aria-label="End call"
            className="px-4 py-2.5 rounded-[3px] bg-red-600 hover:bg-red-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <PhoneOff className="w-4 h-4" aria-hidden="true" />
            <span>End Call</span>
          </button>
        </div>
      </div>
    </div>
  );
};
