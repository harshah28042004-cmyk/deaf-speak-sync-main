import { useState, useEffect, useCallback } from 'react';

export const useTextToSpeech = () => {
  const [isEnabled, setIsEnabled] = useState(true);
  const [isSupported, setIsSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    // Check if speech synthesis is supported
    if ('speechSynthesis' in window) {
      setIsSupported(true);

      // Load voices asynchronously
      const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        setVoices(availableVoices);
        setVoicesLoaded(true);
      };

      // Voices might already be loaded
      loadVoices();

      // Listen for voices to be loaded (in case they load later)
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }, []);

  const speak = useCallback((text: string, language: 'en' | 'kn' = 'en') => {
    if (!isSupported || !isEnabled || !text || !voicesLoaded) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.6; // Even slower rate for better pronunciation
    utterance.pitch = 1.0; // Natural pitch for clarity
    utterance.volume = 1; // Full volume for audibility

    // Set language code for proper pronunciation
    const langCode = language === 'kn' ? 'kn-IN' : 'en-US';
    utterance.lang = langCode;

    // Select a voice that matches the language if available, preferring local service voices
    let matchingVoice = voices.find(voice => voice.lang === langCode && voice.localService);
    if (!matchingVoice) {
      matchingVoice = voices.find(voice => voice.lang.startsWith(langCode.split('-')[0]) && voice.localService);
    }
    if (!matchingVoice) {
      matchingVoice = voices.find(voice => voice.lang.startsWith(langCode.split('-')[0]));
    }
    if (!matchingVoice) {
      // Fallback to default voice
      matchingVoice = voices.find(voice => voice.default) || voices[0];
    }

    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [isSupported, isEnabled, voicesLoaded, voices]);

  const toggleEnabled = () => {
    setIsEnabled(prev => !prev);
    if (isSpeaking) {
      window.speechSynthesis.cancel();
    }
  };

  return {
    isEnabled,
    isSupported,
    isSpeaking,
    voicesLoaded,
    speak,
    toggleEnabled,
  };
};
