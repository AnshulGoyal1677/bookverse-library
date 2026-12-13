import { beforeEach, expect, test } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ReadingProvider } from '../context/ReadingProvider';
import ReadingDashboard from './ReadingDashboard';
beforeEach(() => localStorage.clear());
test('shows empty list', () => { render(<MemoryRouter><ReadingProvider><ReadingDashboard /></ReadingProvider></MemoryRouter>); expect(screen.getByText('Your reading list is empty.')).toBeInTheDocument(); });
test('updates saved progress on status change', () => { localStorage.setItem('bookverse_reading_list_guest', JSON.stringify([{ bookId: 1, title: 'Sample book', author: 'Author', status: 'Want to Read', progress: 0, coverImage: 'cover.jpg' }])); render(<MemoryRouter><ReadingProvider><ReadingDashboard /></ReadingProvider></MemoryRouter>); fireEvent.change(screen.getByLabelText('Reading status'), { target: { value: 'Completed' } }); expect(screen.getByRole('slider')).toHaveValue('100'); expect(JSON.parse(localStorage.getItem('bookverse_reading_list_guest'))[0].progress).toBe(100); });
