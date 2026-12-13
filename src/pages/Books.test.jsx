import { afterEach, beforeEach, expect, jest, test } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Books from './Books';
beforeEach(() => { localStorage.clear(); jest.useFakeTimers(); });
afterEach(() => jest.useRealTimers());
test('catalogue waits for debounce before filtering', () => { render(<MemoryRouter><Books /></MemoryRouter>); fireEvent.change(screen.getByRole('textbox', { name: 'Search books' }), { target: { value: 'zzzz-unmatched-title' } }); expect(screen.queryByText('No books found matching your criteria.')).not.toBeInTheDocument(); act(() => jest.advanceTimersByTime(300)); expect(screen.getByText('No books found matching your criteria.')).toBeInTheDocument(); });
