import { useCallback, useRef } from 'react';

/**
 * 防抖Hook
 * @param {Function} fn - 需要防抖的函数
 * @param {number} delay - 延迟时间（毫秒）
 * @param {Object} options - 配置选项
 * @param {boolean} options.immediate - 是否立即执行
 * @param {boolean} options.leading - 是否在延迟开始前调用
 * @param {boolean} options.trailing - 是否在延迟结束后调用
 * @returns {Object} 包含防抖函数和取消函数的对象
 */
export default function useDebounce(fn, delay = 300, options = {}) {
  const { immediate = false, leading = false, trailing = true } = options;
  const timerRef = useRef(null);
  const isFirstCallRef = useRef(true);
  const lastCallTimeRef = useRef(0);

  const debouncedFn = useCallback((...args) => {
    const now = Date.now();
    const timeSinceLastCall = now - lastCallTimeRef.current;

    // 清除之前的定时器
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    // 如果是第一次调用且需要立即执行
    if (immediate && isFirstCallRef.current) {
      isFirstCallRef.current = false;
      lastCallTimeRef.current = now;
      return fn(...args);
    }

    // 如果需要leading调用且距离上次调用时间足够长
    if (leading && timeSinceLastCall >= delay) {
      lastCallTimeRef.current = now;
      return fn(...args);
    }

    // 设置新的定时器
    if (trailing) {
      timerRef.current = setTimeout(() => {
        fn(...args);
        lastCallTimeRef.current = Date.now();
        isFirstCallRef.current = true;
      }, delay);
    }
  }, [fn, delay, immediate, leading, trailing]);

  // 取消函数
  const cancel = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    isFirstCallRef.current = true;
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
    debouncedFn,
    cancel,
    flush
  };
} 