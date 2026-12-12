import {useEffect, useRef} from 'react';
import {animate, useInView, useReducedMotion} from 'motion/react';
import {formatBRL} from '../data/studioData';

interface AnimatedPriceProps {
  value: number;
  duration?: number;
  className?: string;
}

export function AnimatedPrice({value, duration = 0.6, className = ''}: AnimatedPriceProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {once: true, amount: 0.15});
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (shouldReduceMotion) {
      el.textContent = formatBRL(value);
      return;
    }

    if (!isInView) return;

    let lastRendered = -1;
    const controls = animate(0, value, {
      duration,
      ease: [0.25, 0.85, 0.35, 1],
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        if (rounded !== lastRendered && ref.current) {
          lastRendered = rounded;
          ref.current.textContent = formatBRL(rounded);
        }
      },
      onComplete: () => {
        if (ref.current) {
          ref.current.textContent = formatBRL(value);
        }
      },
    });

    return () => controls.stop();
  }, [isInView, value, duration, shouldReduceMotion]);

  return (
    <span ref={ref} className={`tabular-price ${className}`}>
      {shouldReduceMotion ? formatBRL(value) : formatBRL(0)}
    </span>
  );
}

interface AnimatedCountProps {
  value: number;
  padZero?: boolean;
  duration?: number;
  className?: string;
}

export function AnimatedCount({
  value,
  padZero = false,
  duration = 0.6,
  className = '',
}: AnimatedCountProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {once: true, amount: 0.15});
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const formatCount = (n: number) => (padZero && n < 10 ? `0${n}` : String(n));

    if (shouldReduceMotion) {
      el.textContent = formatCount(value);
      return;
    }

    if (!isInView) return;

    let lastRendered = -1;
    const controls = animate(0, value, {
      duration,
      ease: [0.25, 0.85, 0.35, 1],
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        if (rounded !== lastRendered && ref.current) {
          lastRendered = rounded;
          ref.current.textContent = formatCount(rounded);
        }
      },
      onComplete: () => {
        if (ref.current) {
          ref.current.textContent = formatCount(value);
        }
      },
    });

    return () => controls.stop();
  }, [isInView, value, padZero, duration, shouldReduceMotion]);

  const initialText = shouldReduceMotion
    ? padZero && value < 10
      ? `0${value}`
      : String(value)
    : padZero
      ? '00'
      : '0';

  return (
    <span ref={ref} className={`tabular-price ${className}`}>
      {initialText}
    </span>
  );
}
