import { afterEach, beforeEach, expect, jest, test } from '@jest/globals';
import { act, renderHook } from '@testing-library/react';
import useDebounce from './useDebounce';
beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());
test('uses the default 300ms delay', () => { const { result, rerender } = renderHook(({ value }) => useDebounce(value), { initialProps: { value: '' } }); rerender({ value: 'Harry' }); act(() => jest.advanceTimersByTime(299)); expect(result.current).toBe(''); act(() => jest.advanceTimersByTime(1)); expect(result.current).toBe('Harry'); });
test('cancels earlier timers', () => { const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), { initialProps: { value: 'A' } }); rerender({ value: 'B' }); act(() => jest.advanceTimersByTime(200)); rerender({ value: 'C' }); act(() => jest.advanceTimersByTime(299)); expect(result.current).toBe('A'); act(() => jest.advanceTimersByTime(1)); expect(result.current).toBe('C'); });
test('returns the initial value immediately', () => {
  const { result } = renderHook(() => useDebounce('Dune'));

  expect(result.current).toBe('Dune');
});
test('supports a custom debounce delay', () => {
  const { result, rerender } = renderHook(
    ({ value }) => useDebounce(value, 500),
    { initialProps: { value: 'A' } }
  );

  rerender({ value: 'B' });

  act(() => jest.advanceTimersByTime(499));

  expect(result.current).toBe('A');

  act(() => jest.advanceTimersByTime(1));

  expect(result.current).toBe('B');
});
test('restarts the timer when the delay changes', () => {
  const { result, rerender } = renderHook(
    ({ value, delay }) => useDebounce(value, delay),
    { initialProps: { value: 'A', delay: 300 } }
  );

  rerender({ value: 'B', delay: 300 });

  act(() => jest.advanceTimersByTime(100));

  rerender({ value: 'B', delay: 500 });

  act(() => jest.advanceTimersByTime(499));

  expect(result.current).toBe('A');

  act(() => jest.advanceTimersByTime(1));

  expect(result.current).toBe('B');
});
test('clears pending timers when the hook unmounts', () => {
  const { rerender, unmount } = renderHook(
    ({ value }) => useDebounce(value),
    { initialProps: { value: 'A' } }
  );

  rerender({ value: 'B' });

  expect(jest.getTimerCount()).toBe(1);

  unmount();

  expect(jest.getTimerCount()).toBe(0);
});
