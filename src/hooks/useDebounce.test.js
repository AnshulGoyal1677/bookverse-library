import { afterEach, beforeEach, expect, jest, test } from '@jest/globals';
import { act, renderHook } from '@testing-library/react';
import useDebounce from './useDebounce';
beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());
test('uses the default 300ms delay', () => { const { result, rerender } = renderHook(({ value }) => useDebounce(value), { initialProps: { value: '' } }); rerender({ value: 'Harry' }); act(() => jest.advanceTimersByTime(299)); expect(result.current).toBe(''); act(() => jest.advanceTimersByTime(1)); expect(result.current).toBe('Harry'); });
test('cancels earlier timers', () => { const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), { initialProps: { value: 'A' } }); rerender({ value: 'B' }); act(() => jest.advanceTimersByTime(200)); rerender({ value: 'C' }); act(() => jest.advanceTimersByTime(299)); expect(result.current).toBe('A'); act(() => jest.advanceTimersByTime(1)); expect(result.current).toBe('C'); });
