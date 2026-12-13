import { useEffect, useState } from 'react';

interface NavigatorWithConnection extends Navigator {
  connection?: {
    saveData?: boolean;
  };
}

export function useWebGLSupport(reducedMotion: boolean): boolean {
  const [supported, setSupported] = useState<boolean>(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setSupported(false);
      return;
    }

    const nav = navigator as NavigatorWithConnection;
    if (nav.connection?.saveData) {
      setSupported(false);
      return;
    }

    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2', { powerPreference: 'high-performance' }) ||
        canvas.getContext('webgl');
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, [reducedMotion]);

  return supported;
}
