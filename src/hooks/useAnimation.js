import { useState, useCallback } from 'react';

export function useAnimation(initial = true) {
  const [isPlaying, setIsPlaying] = useState(initial);

  const toggle = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  return { isPlaying, toggle };
}
