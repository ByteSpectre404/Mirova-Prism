import { useEffect, useRef, useState } from 'react';

export interface TiltVector {
  x: number;
  y: number;
}

export function usePointerTilt(disabled = false): TiltVector {
  const [tilt, setTilt] = useState<TiltVector>({ x: 0.14, y: -0.08 });
  const targetRef = useRef<TiltVector>({ x: 0.14, y: -0.08 });
  const currentRef = useRef<TiltVector>({ x: 0.14, y: -0.08 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (disabled || typeof window === 'undefined') {
      return;
    }

    let active = true;

    const tick = () => {
      if (!active) return;
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;

      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
        currentRef.current = {
          x: currentRef.current.x + dx * 0.14,
          y: currentRef.current.y + dy * 0.14,
        };
        setTilt(currentRef.current);
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -((event.clientY / window.innerHeight) * 2 - 1);
      targetRef.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      };
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      active = false;
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [disabled]);

  return tilt;
}
