import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Video, VideoOff, Volume2, VolumeX, Loader2 } from 'lucide-react';

interface ControlPanelProps {
  isActive: boolean;
  isLoading: boolean;
  isVoiceEnabled: boolean;
  isSpeaking: boolean;
  onStart: () => void;
  onStop: () => void;
  onToggleVoice: () => void;
}

export const ControlPanel = ({
  isActive,
  isLoading,
  isVoiceEnabled,
  isSpeaking,
  onStart,
  onStop,
  onToggleVoice,
}: ControlPanelProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="flex flex-wrap gap-4 justify-center items-center"
    >
      <Button
        onClick={isActive ? onStop : onStart}
        disabled={isLoading}
        size="lg"
        className="min-w-[180px] bg-gradient-primary hover:opacity-90 transition-opacity text-primary-foreground shadow-glow-purple"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Loading...
          </>
        ) : isActive ? (
          <>
            <VideoOff className="w-5 h-5 mr-2" />
            Stop Detection
          </>
        ) : (
          <>
            <Video className="w-5 h-5 mr-2" />
            Start Detection
          </>
        )}
      </Button>

      <Button
        onClick={onToggleVoice}
        disabled={!isActive}
        size="lg"
        variant="outline"
        className="min-w-[180px] border-accent/50 text-accent hover:bg-accent/10"
      >
        {isVoiceEnabled ? (
          <>
            <Volume2 className={`w-5 h-5 mr-2 ${isSpeaking ? 'animate-pulse' : ''}`} />
            Voice On
          </>
        ) : (
          <>
            <VolumeX className="w-5 h-5 mr-2" />
            Voice Off
          </>
        )}
      </Button>
    </motion.div>
  );
};
