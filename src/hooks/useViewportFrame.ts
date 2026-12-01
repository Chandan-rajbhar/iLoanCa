import { useEffect, useState } from 'react';

export function useViewportFrame(): {
  isDesktopFinePointer: boolean;
  desktopWidescreen: boolean;
  toggleDesktopWidescreen: () => void;
} {
  const [isDesktopFinePointer, setIsDesktopFinePointer] = useState(false);
  const [desktopWidescreen, setDesktopWidescreen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1025px) and (hover: hover) and (pointer: fine)');

    const syncMetrics = () => {
      const fineDesktop = mq.matches;
      setIsDesktopFinePointer(fineDesktop);

      const vh = window.visualViewport?.height ?? window.innerHeight;
      document.documentElement.style.setProperty('--app-h', `${vh}px`);
      document.documentElement.style.removeProperty('--frame-scale');
    };

    syncMetrics();

    const onResize = () => syncMetrics();
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    window.visualViewport?.addEventListener('resize', onResize);
    mq.addEventListener('change', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      window.visualViewport?.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onResize);
    };
  }, []);

  return {
    isDesktopFinePointer,
    desktopWidescreen,
    toggleDesktopWidescreen: () => setDesktopWidescreen((prev) => !prev),
  };
}

