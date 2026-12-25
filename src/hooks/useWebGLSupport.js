import { useEffect, useState } from 'react';

/**
 * Safely checks whether WebGL rendering is available on the current device.
 * Used to fall back gracefully to a static showroom illustration on older
 * Android phones or browsers where WebGL is disabled/unavailable.
 */
export function useWebGLSupport() {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('experimental-webgl');

      if (!gl) {
        setSupported(false);
        return;
      }
      const loseExt = gl.getExtension('WEBGL_lose_context');
      if (loseExt) {
        // Release test context immediately so we don't consume mobile GPU slots
        loseExt.loseContext();
      }
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}

/**
 * Tracks whether a DOM element is visible in the viewport so offscreen 3D
 * canvases can pause rendering and save battery on low-cost Android phones.
 */
export function useInViewport(ref, rootMargin = '120px') {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsVisible(entry.isIntersecting);
      },
      { rootMargin, threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return isVisible;
}
