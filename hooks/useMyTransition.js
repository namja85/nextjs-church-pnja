import { useRef, useEffect } from 'react';

export default function useMyTransition(options, effectFn) {
  const refs = useRef([]);
  const observerRef = useRef(null);

  useEffect(() => {
    const observerCallbackFn = (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          effectFn(e);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallbackFn, options);
    observerRef.current = observer;

    refs.current.forEach((el) => {
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
      observerRef.current = null;
    };
  }, [effectFn, options]);

  const setRef = (el) => {
    if (!el || refs.current.includes(el)) {
      return;
    }

    refs.current.push(el);
    observerRef.current?.observe?.(el);
  };

  return {
    setRef,
  };
}
