import { useEffect, useRef, useState } from 'react';

/**
 * Runs a recurring, decorative animation only while it can be seen:
 * it pauses when the element leaves the viewport or the tab is hidden, never starts under
 * reduced motion, and can be paused by the visitor (WCAG 2.2.2 for motion longer than 5 s).
 */
export function useLoopWhileVisible<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener('change', onMq);
    const onVis = () => setPageVisible(document.visibilityState === 'visible');
    onVis();
    document.addEventListener('visibilitychange', onVis);
    const el = ref.current;
    let io: IntersectionObserver | undefined;
    if (el && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver((entries) => setInView(entries.some((e) => e.isIntersecting)), { threshold });
      io.observe(el);
    }
    return () => { mq.removeEventListener('change', onMq); document.removeEventListener('visibilitychange', onVis); io?.disconnect(); };
  }, [threshold]);

  const running = inView && pageVisible && !userPaused && !reduced;
  return { ref, running, reduced, userPaused, togglePause: () => setUserPaused((p) => !p) };
}
