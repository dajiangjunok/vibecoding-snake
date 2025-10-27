'use client';

import { useCallback, useRef, useEffect } from 'react';

interface SoundEffects {
  playEat: () => void;
  playGameOver: () => void;
  playMove: () => void;
  toggleMute: () => void;
  isMuted: boolean;
}

export const useSoundEffects = (): SoundEffects => {
  const isMutedRef = useRef(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current && typeof window !== 'undefined') {
      try {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      } catch (error) {
        console.warn('Audio context not supported:', error);
      }
    }
  }, []);

  const createTone = useCallback((frequency: number, duration: number, type: OscillatorType = 'sine') => {
    if (!audioContextRef.current || isMutedRef.current) return;

    try {
      const oscillator = audioContextRef.current.createOscillator();
      const gainNode = audioContextRef.current.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContextRef.current.destination);

      oscillator.frequency.setValueAtTime(frequency, audioContextRef.current.currentTime);
      oscillator.type = type;

      gainNode.gain.setValueAtTime(0, audioContextRef.current.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, audioContextRef.current.currentTime + 0.01);
      gainNode.gain.linearRampToValueAtTime(0, audioContextRef.current.currentTime + duration);

      oscillator.start(audioContextRef.current.currentTime);
      oscillator.stop(audioContextRef.current.currentTime + duration);
    } catch (error) {
      console.warn('Sound playback failed:', error);
    }
  }, []);

  const playEat = useCallback(() => {
    initAudioContext();
    createTone(800, 0.1, 'square');
    setTimeout(() => createTone(1000, 0.1, 'square'), 50);
  }, [createTone, initAudioContext]);

  const playGameOver = useCallback(() => {
    initAudioContext();
    createTone(300, 0.2, 'sawtooth');
    setTimeout(() => createTone(250, 0.2, 'sawtooth'), 100);
    setTimeout(() => createTone(200, 0.3, 'sawtooth'), 200);
  }, [createTone, initAudioContext]);

  const playMove = useCallback(() => {
    initAudioContext();
    createTone(150, 0.05, 'triangle');
  }, [createTone, initAudioContext]);

  const toggleMute = useCallback(() => {
    isMutedRef.current = !isMutedRef.current;
  }, []);

  useEffect(() => {
    const handleUserInteraction = () => {
      initAudioContext();
      if (audioContextRef.current?.state === 'suspended') {
        audioContextRef.current.resume();
      }
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
    };

    document.addEventListener('click', handleUserInteraction);
    document.addEventListener('keydown', handleUserInteraction);

    return () => {
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
    };
  }, [initAudioContext]);

  return {
    playEat,
    playGameOver,
    playMove,
    toggleMute,
    isMuted: isMutedRef.current,
  };
};