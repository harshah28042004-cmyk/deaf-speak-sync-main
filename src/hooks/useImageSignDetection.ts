import { useState, useCallback, useRef } from 'react';
import { Hands, Results, HAND_CONNECTIONS } from '@mediapipe/hands';
import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils';

export interface DetectedGesture {
  text: string;
  confidence: number;
  timestamp: number;
}

export const useImageSignDetection = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [detectedGesture, setDetectedGesture] = useState<DetectedGesture | null>(null);
  const [error, setError] = useState<string>('');
  const [uploadedImage, setUploadedImage] = useState<string>('');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const handsRef = useRef<Hands | null>(null);

  // Gesture recognition implementation...
  const recognizeGesture = useCallback((results: Results): DetectedGesture | null => {
    if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
      return null;
    }

    const landmarks = results.multiHandLandmarks[0];

    // Extract key landmarks with better structure
    const wrist = landmarks[0];
    const thumb = { tip: landmarks[4], base: landmarks[2], mcp: landmarks[1] };
    const index = { tip: landmarks[8], pip: landmarks[6], mcp: landmarks[5] };
    const middle = { tip: landmarks[12], pip: landmarks[10], mcp: landmarks[9] };
    const ring = { tip: landmarks[16], pip: landmarks[14], mcp: landmarks[13] };
    const pinky = { tip: landmarks[20], pip: landmarks[18], mcp: landmarks[17] };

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

    const fingerStates = {
      thumb: isExtended({ tip: thumb.tip, pip: thumb.base, mcp: thumb.mcp }),
      index: isExtended(index),
      middle: isExtended(middle),
      ring: isExtended(ring),
      pinky: isExtended(pinky),
    };

    const extendedCount = Object.values(fingerStates).filter(Boolean).length;

    // Implement gesture detection logic here (like A-Z, words, numbers)

    // Example: Stop - Fist
    if (!fingerStates.index && !fingerStates.middle && !fingerStates.ring && !fingerStates.pinky) {
      return { text: 'Stop', confidence: 0.90, timestamp: Date.now() };
    }

    return null;
  }, []);

  const onResults = useCallback((results: Results) => {
    if (!canvasRef.current || !imageRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(imageRef.current, 0, 0, canvas.width, canvas.height);

    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
      for (const landmarks of results.multiHandLandmarks) {
        drawConnectors(ctx, landmarks, HAND_CONNECTIONS, {
          color: '#00F5FF',
          lineWidth: 3,
        });

        drawLandmarks(ctx, landmarks, {
          color: '#FF006E',
          fillColor: '#8B5CF6',
          lineWidth: 2,
          radius: 6,
        });
      }

      const gesture = recognizeGesture(results);
      setDetectedGesture(gesture);
    } else {
      setDetectedGesture({
        text: 'No hand detected',
        confidence: 0,
        timestamp: Date.now(),
      });
    }
  }, [recognizeGesture]);

  const processImage = useCallback(async (imageFile: File | string) => {
    setIsLoading(true);
    setError('');
    setDetectedGesture(null);

    try {
      if (!handsRef.current) {
        handsRef.current = new Hands({
          locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
        });

        handsRef.current.setOptions({
          maxNumHands: 1,
          modelComplexity: 1,
          minDetectionConfidence: 0.7,
          minTrackingConfidence: 0.7,
        });

        handsRef.current.onResults(onResults);
      }

      const img = new Image();
      img.crossOrigin = 'anonymous';

      if (typeof imageFile === 'string') {
        img.src = imageFile;
      } else {
        img.src = URL.createObjectURL(imageFile);
      }

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      imageRef.current = img;
      setUploadedImage(img.src);

      if (canvasRef.current) {
        canvasRef.current.width = img.width;
        canvasRef.current.height = img.height;
      }

      await handsRef.current.send({ image: img });
    } catch (err) {
      console.error('Image processing error:', err);
      setError('Failed to process image. Please try another image.');
    } finally {
      setIsLoading(false);
    }
  }, [onResults]);

  const clearImage = useCallback(() => {
    setUploadedImage('');
    setDetectedGesture(null);
    setError('');

    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  }, []);

  const cleanup = useCallback(() => {
    if (handsRef.current) {
      handsRef.current.close();
      handsRef.current = null;
    }
  }, []);

  return {
    canvasRef,
    isLoading,
    detectedGesture,
    error,
    uploadedImage,
    processImage,
    clearImage,
    cleanup,
  };
};
