import { useState, useCallback } from 'react';

export function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [danceStyle, setDanceStyle] = useState('wag');

  const toggle = useCallback(() => setIsPlaying(prev => !prev), []);
  const changeSpeed = useCallback((v) => setSpeed(v), []);
  const changeDanceStyle = useCallback((s) => setDanceStyle(s), []);

  return { isPlaying, speed, danceStyle, toggle, changeSpeed, changeDanceStyle };
}
