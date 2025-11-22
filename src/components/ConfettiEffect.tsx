import { useEffect } from 'react';
import confetti from 'canvas-confetti';

interface ConfettiEffectProps {
  trigger: boolean;
  variant?: 'success' | 'celebration' | 'sparkles';
}

export const ConfettiEffect = ({ trigger, variant = 'success' }: ConfettiEffectProps) => {
  useEffect(() => {
    if (!trigger) return;

    const duration = 2000;
    const animationEnd = Date.now() + duration;

    const colors = {
      success: ['#00F5FF', '#8B5CF6', '#FF006E'],
      celebration: ['#FFD700', '#FF6B6B', '#4ECDC4', '#FF006E'],
      sparkles: ['#FFD700', '#FFA500', '#FF69B4'],
    };

    const confettiColors = colors[variant];

    if (variant === 'success') {
      // Quick burst from center - reduced intensity
      confetti({
        particleCount: 10,
        spread: 5,
        origin: { y: 0.6 },
        colors: confettiColors,
        gravity: 0.8,
        drift: 0.1,
      });
    } else if (variant === 'celebration') {
      // Continuous confetti from both sides
      const interval = setInterval(() => {
        if (Date.now() > animationEnd) {
          clearInterval(interval);
          return;
        }

        confetti({
          particleCount: 3,
          angle: 20,
          spread: 15,
          origin: { x: 0, y: 0.8 },
          colors: confettiColors,
        });

        confetti({
          particleCount: 3,
          angle: 20,
          spread: 15,
          origin: { x: 1, y: 0.8 },
          colors: confettiColors,
        });
      }, 50);

      return () => clearInterval(interval);
    } else if (variant === 'sparkles') {
      // Star burst effect
      const count = 20;
      const defaults = {
        origin: { y: 0.7 },
        colors: confettiColors,
      };

      function fire(particleRatio: number, opts: confetti.Options) {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio),
        });
      }

      fire(0.25, {
        spread: 26,
        startVelocity: 15,
      });

      fire(0.2, {
        spread: 20,
      });

      fire(0.35, {
        spread: 20,
        decay: 0.91,
        scalar: 0.8,
      });

      fire(0.1, {
        spread: 20,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2,
      });

      fire(0.1, {
        spread: 20,
        startVelocity: 45,
      });
    }
  }, [trigger, variant]);

  return null;
};
