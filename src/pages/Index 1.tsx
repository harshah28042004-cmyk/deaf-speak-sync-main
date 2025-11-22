import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useImageSignDetection } from '@/hooks/useImageSignDetection';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';
import { ImageUploadZone } from '@/components/ImageUploadZone';
import { DetectionDisplay } from '@/components/DetectionDisplay';
import { HowItWorks } from '@/components/HowItWorks';
import { ConfettiEffect } from '@/components/ConfettiEffect';
import { ParticleBackground } from '@/components/ParticleBackground';
import { LanguageSelector } from '@/components/LanguageSelector';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX } from 'lucide-react';
import { toast } from 'sonner';
import { getMultiLanguageOutput } from '@/utils/translations';

const Index = () => {
  const {
    canvasRef,
    isLoading,
    detectedGesture,
    error,
    uploadedImage,
    processImage,
    clearImage,
    cleanup,
  } = useImageSignDetection();

  const {
    isEnabled: isVoiceEnabled,
    isSupported: isVoiceSupported,
    isSpeaking,
    speak,
    toggleEnabled: toggleVoice,
  } = useTextToSpeech();

  const [showConfetti, setShowConfetti] = useState(false);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(['en', 'kn']);
  const [translations, setTranslations] = useState<{ language: string; text: string; code: string }[]>([]);

  // Handle language toggle
  const handleLanguageToggle = (language: string) => {
    setSelectedLanguages(prev => {
      if (prev.includes(language)) {
        return prev.filter(l => l !== language);
      }
      return [...prev, language];
    });
  };

  // Speak detected gestures
  useEffect(() => {
    if (detectedGesture && detectedGesture.text !== 'Unknown Sign' && detectedGesture.text !== 'No hand detected') {
      // Generate translations for selected languages
      const multiLangOutput = getMultiLanguageOutput(detectedGesture.text, selectedLanguages);
      setTranslations(multiLangOutput);

      // Speak in first selected language
      if (isVoiceEnabled && multiLangOutput.length > 0) {
        speak(multiLangOutput[0].text, multiLangOutput[0].code as 'en' | 'kn');
      }

      // Show confetti for good detections
      if (detectedGesture.confidence > 0.6) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 100);
      }
    }
  }, [detectedGesture, isVoiceEnabled, speak, selectedLanguages]);

  // Handle manual speak
  const handleSpeak = (text: string, code: string) => {
    if (isVoiceEnabled) {
      speak(text, code as 'en' | 'kn');
    }
  };

  // Show error toasts
  useEffect(() => {
    if (error) {
      toast.error('Processing Error', {
        description: error,
      });
    }
  }, [error]);

  // Check voice support
  useEffect(() => {
    if (!isVoiceSupported) {
      toast.info('Voice Output Unavailable', {
        description: 'Voice output is not supported on this browser.',
      });
    }
  }, [isVoiceSupported]);

  // Cleanup on unmount
  useEffect(() => {
    return () => cleanup();
  }, [cleanup]);

  return (
    <div className="min-h-screen bg-gradient-dark relative overflow-hidden">
      {/* Particle Background */}
      <ParticleBackground />

      {/* Confetti Effect */}
      <ConfettiEffect trigger={showConfetti} variant="success" />

      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 glass-card">
        <div className="container mx-auto px-4 py-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-4 gradient-text animate-gradient-shift"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              Sign Language Direction
            </motion.h1>
            <motion.p
              className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Experience the future of communication • AI-powered gesture detection •
              Real-time translation in multiple languages
            </motion.p>
            <motion.div
              className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                Neural Processing
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                Multi-Language Support
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                Voice Synthesis
              </span>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 relative z-10">
        <div className="space-y-8">
          {/* Language Selector */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <LanguageSelector
              selectedLanguages={selectedLanguages}
              onLanguageToggle={handleLanguageToggle}
            />
          </motion.div>

          {/* Image Upload Zone */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <ImageUploadZone
              onImageUpload={processImage}
              isLoading={isLoading}
              uploadedImage={uploadedImage}
              onClear={clearImage}
              canvasRef={canvasRef}
            />
          </motion.div>

          {/* Detection Display */}
          {uploadedImage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <DetectionDisplay
                gesture={detectedGesture}
                translations={translations}
                onSpeak={handleSpeak}
              />
            </motion.div>
          )}

          {/* Voice Control */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex justify-center"
          >
            <Button
              onClick={toggleVoice}
              disabled={!uploadedImage}
              size="lg"
              variant="outline"
              className="hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/50 glow-primary hover:glow-accent"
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
        </div>

        {/* How It Works Section */}
        <HowItWorks />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-20 glass-card relative z-10">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground text-sm">
            Built with React, TypeScript, MediaPipe, and Web Speech API
          </p>
          <p className="text-muted-foreground text-xs mt-2">
            Making sign language accessible in English & Kannada 🇮🇳
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
