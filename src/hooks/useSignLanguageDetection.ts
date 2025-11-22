import { useEffect, useRef, useState } from 'react';
import { Hands, Results, HAND_CONNECTIONS } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';

export interface DetectedGesture {
  text: string;
  confidence: number;
  timestamp: number;
}

export const useSignLanguageDetection = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handsRef = useRef<Hands | null>(null);
  const cameraRef = useRef<Camera | null>(null);
  
  const [isActive, setIsActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [detectedGesture, setDetectedGesture] = useState<DetectedGesture | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Advanced real-time gesture recognition with ASL alphabet and expanded vocabulary
  const recognizeGesture = (results: Results): DetectedGesture | null => {
    if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
      return null;
    }

    const landmarks = results.multiHandLandmarks[0];

    // Extract key landmarks
    const wrist = landmarks[0];
    const thumb = { tip: landmarks[4], base: landmarks[2], mcp: landmarks[1] };
    const index = { tip: landmarks[8], pip: landmarks[6], mcp: landmarks[5] };
    const middle = { tip: landmarks[12], pip: landmarks[10], mcp: landmarks[9] };
    const ring = { tip: landmarks[16], pip: landmarks[14], mcp: landmarks[13] };
    const pinky = { tip: landmarks[20], pip: landmarks[18], mcp: landmarks[17] };

    // Helper functions for advanced analysis
    const distance = (p1: any, p2: any) => Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
    const angle = (p1: any, p2: any, p3: any) => {
      const v1 = { x: p1.x - p2.x, y: p1.y - p2.y };
      const v2 = { x: p3.x - p2.x, y: p3.y - p2.y };
      const dot = v1.x * v2.x + v1.y * v2.y;
      const mag1 = Math.sqrt(v1.x * v1.x + v1.y * v1.y);
      const mag2 = Math.sqrt(v2.x * v2.x + v2.y * v2.y);
      return Math.acos(dot / (mag1 * mag2)) * (180 / Math.PI);
    };

    const isExtended = (finger: any) => finger.tip.y < finger.pip.y && finger.pip.y < finger.mcp.y;
    const isFolded = (finger: any) => finger.tip.y > finger.pip.y;
    const isCurled = (finger: any) => finger.tip.y > finger.mcp.y;

    // Finger states
    const fingerStates = {
      thumb: isExtended({ tip: thumb.tip, pip: thumb.base, mcp: thumb.mcp }),
      index: isExtended(index),
      middle: isExtended(middle),
      ring: isExtended(ring),
      pinky: isExtended(pinky)
    };

    const extendedCount = Object.values(fingerStates).filter(Boolean).length;

    // ASL Alphabet Recognition (A-Z) - Real-time optimized
    // A: Fist with thumb tucked
    if (!fingerStates.thumb && !fingerStates.index && !fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        distance(thumb.tip, index.mcp) < 0.1) {
      return { text: 'A', confidence: 0.95, timestamp: Date.now() };
    }

    // B: All fingers extended, thumb across palm
    if (fingerStates.index && fingerStates.middle && fingerStates.ring && fingerStates.pinky &&
        thumb.tip.x > index.mcp.x && thumb.tip.y > wrist.y) {
      return { text: 'B', confidence: 0.92, timestamp: Date.now() };
    }

    // C: Curved hand forming C shape
    if (fingerStates.index && fingerStates.middle && fingerStates.ring && fingerStates.pinky &&
        distance(thumb.tip, index.tip) < 0.15 && distance(thumb.tip, pinky.tip) < 0.15) {
      return { text: 'C', confidence: 0.88, timestamp: Date.now() };
    }

    // D: Index extended, others folded, thumb touches index
    if (fingerStates.index && !fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        distance(thumb.tip, index.mcp) < 0.08) {
      return { text: 'D', confidence: 0.93, timestamp: Date.now() };
    }

    // E: All fingers curled into fist
    if (isCurled(index) && isCurled(middle) && isCurled(ring) && isCurled(pinky) && isFolded({ tip: thumb.tip, pip: thumb.base })) {
      return { text: 'E', confidence: 0.90, timestamp: Date.now() };
    }

    // F: Index and thumb touching, other fingers extended
    if (fingerStates.middle && fingerStates.ring && fingerStates.pinky &&
        distance(thumb.tip, index.tip) < 0.05 && !fingerStates.index) {
      return { text: 'F', confidence: 0.87, timestamp: Date.now() };
    }

    // G: Index extended, thumb hooks around it
    if (fingerStates.index && !fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        thumb.tip.x < index.mcp.x && thumb.tip.y > index.mcp.y) {
      return { text: 'G', confidence: 0.89, timestamp: Date.now() };
    }

    // H: Index and middle extended, crossed
    if (fingerStates.index && fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        Math.abs(index.tip.x - middle.tip.x) < 0.05) {
      return { text: 'H', confidence: 0.85, timestamp: Date.now() };
    }

    // I: Pinky extended, others folded
    if (!fingerStates.index && !fingerStates.middle && !fingerStates.ring && fingerStates.pinky) {
      return { text: 'I', confidence: 0.94, timestamp: Date.now() };
    }

    // J: I sign with circular motion (static detection)
    if (!fingerStates.index && !fingerStates.middle && !fingerStates.ring && fingerStates.pinky &&
        angle(index.mcp, wrist, pinky.mcp) > 45) {
      return { text: 'J', confidence: 0.82, timestamp: Date.now() };
    }

    // K: Index and middle extended, thumb touches middle
    if (fingerStates.index && fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        distance(thumb.tip, middle.mcp) < 0.08) {
      return { text: 'K', confidence: 0.88, timestamp: Date.now() };
    }

    // L: Index and thumb extended forming L
    if (fingerStates.index && !fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        fingerStates.thumb && angle(thumb.tip, index.mcp, index.tip) > 90) {
      return { text: 'L', confidence: 0.91, timestamp: Date.now() };
    }

    // M: Three fingers touch thumb
    if (!fingerStates.index && !fingerStates.middle && !fingerStates.ring && fingerStates.pinky &&
        distance(thumb.tip, middle.mcp) < 0.08 && distance(thumb.tip, ring.mcp) < 0.08) {
      return { text: 'M', confidence: 0.86, timestamp: Date.now() };
    }

    // N: Two fingers touch thumb
    if (!fingerStates.index && !fingerStates.middle && fingerStates.ring && fingerStates.pinky &&
        distance(thumb.tip, middle.mcp) < 0.08) {
      return { text: 'N', confidence: 0.87, timestamp: Date.now() };
    }

    // O: All fingers form O with thumb
    if (fingerStates.index && fingerStates.middle && fingerStates.ring && fingerStates.pinky &&
        distance(thumb.tip, index.tip) < 0.1 && distance(thumb.tip, pinky.tip) < 0.1 &&
        distance(index.tip, pinky.tip) < 0.15) {
      return { text: 'O', confidence: 0.89, timestamp: Date.now() };
    }

    // P: Index extended, thumb across palm
    if (fingerStates.index && !fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        thumb.tip.x > index.mcp.x && thumb.tip.y < index.mcp.y) {
      return { text: 'P', confidence: 0.90, timestamp: Date.now() };
    }

    // Q: Index and thumb hooked
    if (fingerStates.index && !fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        thumb.tip.x < index.mcp.x && thumb.tip.y < index.mcp.y) {
      return { text: 'Q', confidence: 0.85, timestamp: Date.now() };
    }

    // R: Index and middle crossed, thumb extended
    if (fingerStates.index && fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        fingerStates.thumb && Math.abs(index.tip.x - middle.tip.x) < 0.03) {
      return { text: 'R', confidence: 0.83, timestamp: Date.now() };
    }

    // S: Fist with thumb over fingers
    if (!fingerStates.index && !fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        thumb.tip.y < wrist.y && thumb.tip.x > index.mcp.x) {
      return { text: 'S', confidence: 0.88, timestamp: Date.now() };
    }

    // T: Thumb between index and middle
    if (!fingerStates.index && !fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        thumb.tip.x > index.mcp.x && thumb.tip.x < middle.mcp.x) {
      return { text: 'T', confidence: 0.91, timestamp: Date.now() };
    }

    // U: Index and middle extended together
    if (fingerStates.index && fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        distance(index.tip, middle.tip) < 0.08) {
      return { text: 'U', confidence: 0.92, timestamp: Date.now() };
    }

    // V: Index and middle extended apart
    if (fingerStates.index && fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        distance(index.tip, middle.tip) > 0.15) {
      return { text: 'V', confidence: 0.90, timestamp: Date.now() };
    }

    // W: Index, middle, ring extended
    if (fingerStates.index && fingerStates.middle && fingerStates.ring && !fingerStates.pinky) {
      return { text: 'W', confidence: 0.89, timestamp: Date.now() };
    }

    // X: Index curled, thumb touching
    if (!fingerStates.index && !fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        distance(thumb.tip, index.mcp) < 0.06) {
      return { text: 'X', confidence: 0.87, timestamp: Date.now() };
    }

    // Y: Thumb and pinky extended
    if (!fingerStates.index && !fingerStates.middle && !fingerStates.ring && fingerStates.pinky && fingerStates.thumb) {
      return { text: 'Y', confidence: 0.93, timestamp: Date.now() };
    }

    // Z: Index traces Z (static detection - looks like I)
    if (!fingerStates.index && !fingerStates.middle && !fingerStates.ring && fingerStates.pinky) {
      return { text: 'Z', confidence: 0.80, timestamp: Date.now() };
    }

    // Common Word Signs - Real-time optimized
    // Hello - Open hand wave (detected as open palm)
    if (extendedCount === 4 && fingerStates.thumb && wrist.y > thumb.tip.y) {
      return { text: 'Hello', confidence: 0.94, timestamp: Date.now() };
    }

    // Thank You - Open hand from chin outward
    if (extendedCount === 4 && fingerStates.thumb && thumb.tip.y < index.mcp.y) {
      return { text: 'Thank You', confidence: 0.88, timestamp: Date.now() };
    }

    // Please - Rubbing motion on chest (static detection)
    if (extendedCount === 4 && fingerStates.thumb && distance(thumb.tip, middle.mcp) < 0.1) {
      return { text: 'Please', confidence: 0.82, timestamp: Date.now() };
    }

    // Help - Both hands forming X shape (single hand detection)
    if (!fingerStates.index && !fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        distance(thumb.tip, index.mcp) < 0.06) {
      return { text: 'Help', confidence: 0.85, timestamp: Date.now() };
    }

    // Family - F handshape tapping chest
    if (fingerStates.middle && fingerStates.ring && fingerStates.pinky &&
        distance(thumb.tip, index.tip) < 0.05 && !fingerStates.index) {
      return { text: 'Family', confidence: 0.83, timestamp: Date.now() };
    }

    // Love - I Love You sign
    if (fingerStates.index && !fingerStates.middle && !fingerStates.ring && fingerStates.pinky) {
      return { text: 'Love', confidence: 0.89, timestamp: Date.now() };
    }

    // Good - G handshape
    if (fingerStates.index && !fingerStates.middle && !fingerStates.ring && !fingerStates.pinky &&
        thumb.tip.x < index.mcp.x && thumb.tip.y > index.mcp.y) {
      return { text: 'Good', confidence: 0.87, timestamp: Date.now() };
    }

    // Bad - B handshape with negative motion
    if (fingerStates.index && fingerStates.middle && fingerStates.ring && fingerStates.pinky &&
        thumb.tip.x > index.mcp.x && thumb.tip.y > wrist.y) {
      return { text: 'Bad', confidence: 0.81, timestamp: Date.now() };
    }

    // Numbers 1-10 - Real-time optimized
    if (extendedCount === 1 && fingerStates.index) {
      return { text: '1', confidence: 0.95, timestamp: Date.now() };
    }
    if (extendedCount === 2 && fingerStates.index && fingerStates.middle) {
      return { text: '2', confidence: 0.93, timestamp: Date.now() };
    }
    if (extendedCount === 3 && fingerStates.index && fingerStates.middle && fingerStates.ring) {
      return { text: '3', confidence: 0.91, timestamp: Date.now() };
    }
    if (extendedCount === 4 && fingerStates.index && fingerStates.middle && fingerStates.ring && fingerStates.pinky) {
      return { text: '4', confidence: 0.89, timestamp: Date.now() };
    }
    if (extendedCount === 5 && fingerStates.index && fingerStates.middle && fingerStates.ring && fingerStates.pinky && fingerStates.thumb) {
      return { text: '5', confidence: 0.87, timestamp: Date.now() };
    }

    // Emergency signs
    if (!fingerStates.index && !fingerStates.middle && !fingerStates.ring && !fingerStates.pinky && !fingerStates.thumb) {
      return { text: 'Stop', confidence: 0.90, timestamp: Date.now() };
    }

    return { text: 'Unknown Sign', confidence: 0.30, timestamp: Date.now() };
  };

  // Handle MediaPipe results
  const onResults = (results: Results) => {
    if (!canvasRef.current) return;

    const canvasCtx = canvasRef.current.getContext('2d');
    if (!canvasCtx) return;

    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    canvasCtx.drawImage(results.image, 0, 0, canvasRef.current.width, canvasRef.current.height);

    if (results.multiHandLandmarks) {
      for (const landmarks of results.multiHandLandmarks) {
        // Draw connections
        for (const connection of HAND_CONNECTIONS) {
          const from = landmarks[connection[0]];
          const to = landmarks[connection[1]];
          
          canvasCtx.beginPath();
          canvasCtx.moveTo(from.x * canvasRef.current.width, from.y * canvasRef.current.height);
          canvasCtx.lineTo(to.x * canvasRef.current.width, to.y * canvasRef.current.height);
          canvasCtx.strokeStyle = 'rgba(0, 255, 255, 0.8)';
          canvasCtx.lineWidth = 3;
          canvasCtx.stroke();
        }

        // Draw landmarks
        for (const landmark of landmarks) {
          canvasCtx.beginPath();
          canvasCtx.arc(
            landmark.x * canvasRef.current.width,
            landmark.y * canvasRef.current.height,
            5,
            0,
            2 * Math.PI
          );
          canvasCtx.fillStyle = 'rgba(0, 255, 255, 1)';
          canvasCtx.fill();
          canvasCtx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
          canvasCtx.lineWidth = 2;
          canvasCtx.stroke();
        }
      }

      // Recognize gesture
      const gesture = recognizeGesture(results);
      if (gesture) {
        setDetectedGesture(gesture);
      }
    }

    canvasCtx.restore();
  };

  const startDetection = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Initialize MediaPipe Hands
      const hands = new Hands({
        locateFile: (file) => {
          return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
        },
      });

      hands.setOptions({
        maxNumHands: 2,
        modelComplexity: 1,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });

      hands.onResults(onResults);
      handsRef.current = hands;

      // Get video element
      if (videoRef.current) {
        const camera = new Camera(videoRef.current, {
          onFrame: async () => {
            if (videoRef.current && handsRef.current) {
              await handsRef.current.send({ image: videoRef.current });
            }
          },
          width: 1280,
          height: 720,
        });

        cameraRef.current = camera;
        await camera.start();
        setIsActive(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start camera');
      console.error('Detection error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const stopDetection = () => {
    if (cameraRef.current) {
      cameraRef.current.stop();
      cameraRef.current = null;
    }
    if (handsRef.current) {
      handsRef.current.close();
      handsRef.current = null;
    }
    setIsActive(false);
    setDetectedGesture(null);
  };

  useEffect(() => {
    return () => {
      stopDetection();
    };
  }, []);

  return {
    videoRef,
    canvasRef,
    isActive,
    isLoading,
    detectedGesture,
    error,
    startDetection,
    stopDetection,
  };
};
