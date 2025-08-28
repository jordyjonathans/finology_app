import { DependencyList, useEffect, useRef } from "react";

export const useThrottledEffect = (
  callback: () => void,
  deps: DependencyList = [],
  delay: number = 250
) => {
  const lastRanRef = useRef<number>(Date.now());

  useEffect(() => {
    const timeoutHandler = setTimeout(() => {
      if (Date.now() - lastRanRef.current >= delay) {
        callback();
        lastRanRef.current = Date.now();
      }
    }, delay - (Date.now() - lastRanRef.current));

    return () => clearTimeout(timeoutHandler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps]);
};
