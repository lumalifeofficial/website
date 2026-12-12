import { useEffect, useState } from 'react';

const MOBILE_UA_REGEX =
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i;

export function detectIsMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const width = window.innerWidth;
  const isNarrowViewport = width < 768;
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
  const isMobileUA = MOBILE_UA_REGEX.test(ua);
  const isCoarsePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: none) and (pointer: coarse)').matches;

  // Serve mobile UI on phone-sized viewports (<768px), or mobile/touch devices under desktop width (<1024px)
  if (isNarrowViewport) return true;
  if ((isMobileUA || isCoarsePointer) && width < 1024) return true;
  return false;
}

export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(detectIsMobileDevice);

  useEffect(() => {
    const update = () => {
      setIsMobile(detectIsMobileDevice());
    };
    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('orientationchange', update, { passive: true });
    const mq = window.matchMedia('(max-width: 767px)');
    if (mq.addEventListener) {
      mq.addEventListener('change', update);
    }
    update();
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      if (mq.removeEventListener) {
        mq.removeEventListener('change', update);
      }
    };
  }, []);

  return isMobile;
}
