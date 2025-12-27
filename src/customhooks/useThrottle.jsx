import { useEffect, useRef, useState } from "react";

const useThrottle = (value, interval) => {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastExecutionTime = useRef(Date.now());

  useEffect(() => {
    const now = Date.now() - lastExecutionTime.current;
      if (now >= interval) {
        setThrottledValue(value);
        lastExecutionTime.current = Date.now();
      }
  }, [value, interval]);

  return throttledValue;
};
export default useThrottle;
