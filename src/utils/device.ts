import { useEffect, useState } from 'react';

const MOBILE_UA_REGEX =
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i;

export function detectIsMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;

  const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
  const isMobileUA = MOBILE_UA_REGEX.test(ua);
  const screenWidth = typeof window.screen?.width === 'number' ? window.screen.width : window.innerWidth;
  const viewportWidth = window.visualViewport?.width ?? window.innerWidth;
  const hasTouch = typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0;
  const isCoarsePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: none) and (pointer: coarse)').matches;

  // Prefer a genuine mobile layout on phones, including browsers using
  // "Request Desktop Site", where the CSS viewport can be wider than the phone.
  if (isMobileUA) return true;
  if (viewportWidth < 768 || screenWidth < 768) return true;
  if ((hasTouch || isCoarsePointer) && Math.min(screenWidth, viewportWidth) < 1180) return true;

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
