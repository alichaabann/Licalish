import { useCallback, useRef } from 'react';

export function useDoubleTap(
  onDoubleTap: (e: React.MouseEvent | React.TouchEvent) => void,
  onSingleTap?: (e: React.MouseEvent | React.TouchEvent) => void,
  delay = 300
) {
  const lastTapRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleTap = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      const now = Date.now();
      const timeSinceLastTap = now - lastTapRef.current;

      if (timeSinceLastTap < delay && timeSinceLastTap > 0) {
        // Double tap detected
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        onDoubleTap(e);
      } else {
        // Potential single tap - wait to see if double tap comes
        timerRef.current = setTimeout(() => {
          onSingleTap?.(e);
          timerRef.current = null;
        }, delay);
      }

      lastTapRef.current = now;
    },
    [onDoubleTap, onSingleTap, delay]
  );

  return handleTap;
}
