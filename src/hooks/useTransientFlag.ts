import { useCallback, useEffect, useRef, useState } from "react";

export const useTransientFlag = (
  durationMs: number,
): [boolean, () => void, (value: boolean) => void] => {
  const [on, setOn] = useState(false);
  const timerRef = useRef<number | null>(null);

  const cancel = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => cancel, []);

  const trigger = useCallback(() => {
    cancel();
    setOn(true);
    timerRef.current = window.setTimeout(() => {
      setOn(false);
      timerRef.current = null;
    }, durationMs);
  }, [durationMs]);

  const set = useCallback((value: boolean) => {
    cancel();
    setOn(value);
  }, []);

  return [on, trigger, set];
};
