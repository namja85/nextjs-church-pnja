import { useCallback, useMemo } from 'react';
import useMyTransition from './useMyTransition';

export default function useElevateEffect() {
  const options = useMemo(
    () => ({
      root: null,
      rootMargin: '0px 0px -200px 0px',
      threshold: 0,
    }),
    [],
  );

  const effectFn = useCallback((e) => {
    e.target.style.opacity = 1;
    e.target.style.transform = 'translateY(0)';
  }, []);

  const { setRef } = useMyTransition(options, effectFn);

  return { setRef };
}
