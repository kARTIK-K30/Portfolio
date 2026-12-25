import {Pause, Play} from 'lucide-react';

interface MotionControlsProps {
  motionEnabled: boolean;
  onToggleMotion: () => void;
  compact?: boolean;
}

export function MotionControls({
  motionEnabled,
  onToggleMotion,
  compact = false,
}: MotionControlsProps) {
  if (compact) {
    return (
      <button
        type="button"
        onClick={onToggleMotion}
        aria-pressed={!motionEnabled}
        title={motionEnabled ? 'Reduce motion' : 'Enable motion'}
        aria-label={motionEnabled ? 'Reduce motion' : 'Enable motion'}
        className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
          motionEnabled
            ? 'border-white/14 bg-white/[0.04] text-[#d5cec2] hover:border-[#d9a441]/55 hover:text-[#f4d078]'
            : 'border-[#d9a441]/55 bg-[#d9a441]/14 text-[#f7d889]'
        }`}
      >
        {motionEnabled ? (
          <Pause className="h-3.5 w-3.5" />
        ) : (
          <Play className="h-3.5 w-3.5" />
        )}
        <span className="hidden xl:inline">{motionEnabled ? 'Motion' : 'Paused'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggleMotion}
      aria-pressed={!motionEnabled}
      className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg border border-white/14 bg-[#14161d] px-3.5 py-1.5 text-xs font-medium text-[#d8d1c5] transition-colors hover:border-[#d9a441]/55 hover:text-[#f4d078]"
    >
      {motionEnabled ? (
        <Pause className="h-3.5 w-3.5" />
      ) : (
        <Play className="h-3.5 w-3.5 text-[#f4d078]" />
      )}
      <span>{motionEnabled ? 'Reduce motion' : 'Enable motion'}</span>
    </button>
  );
}
