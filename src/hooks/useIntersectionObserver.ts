import { useState, useEffect } from 'react';

interface IntersectionObserverHookReturn<T> {
  ref: React.RefObject<T>;
  isVisible: boolean;
}

export const useIntersectionObserver = <T extends HTMLElement>(options?: IntersectionObserverInit): IntersectionObserverHookReturn<T> => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<T>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [options]);

  return { ref, isVisible };
};