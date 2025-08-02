import { useCallback, useRef } from 'react';

/**
 * 节流Hook
 * @param {Function} fn - 需要节流的函数
 * @param {number} delay - 延迟时间（毫秒）
 * @param {Object} options - 配置选项
 * @param {boolean} options.leading - 是否在延迟开始前调用
 * @param {boolean} options.trailing - 是否在延迟结束后调用
 * @returns {Object} 包含节流函数和取消函数的对象
 */
export default function useThrottle(fn, delay = 300, options = {}) {
  const { leading = true, trailing = true } = options;
  const timerRef = useRef(null);
  const lastCallTimeRef = useRef(0);
  const lastArgsRef = useRef(null);

  const throttledFn = useCallback((...args) => {
    const now = Date.now();
    const timeSinceLastCall = now - lastCallTimeRef.current;

    // 保存最新的参数
    lastArgsRef.current = args;

    // 如果距离上次调用时间足够长，立即执行
    if (timeSinceLastCall >= delay) {
      if (leading) {
        lastCallTimeRef.current = now;
        fn(...args);
      }
    } else {
      // 如果还没有设置定时器，设置一个
      if (!timerRef.current && trailing) {
        const remainingTime = delay - timeSinceLastCall;
        timerRef.current = setTimeout(() => {
          if (lastArgsRef.current) {
            fn(...lastArgsRef.current);
            lastCallTimeRef.current = Date.now();
          }
          timerRef.current = null;
        }, remainingTime);
      }
    }
  }, [fn, delay, leading, trailing]);

  // 取消函数
  const cancel = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    lastArgsRef.current = null;
  }, []);

  // 立即执行函数
  const flush = useCallback((...args) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    return fn(...args);
  }, [fn]);

  return {
    throttledFn,
    cancel,
    flush
  };
} 