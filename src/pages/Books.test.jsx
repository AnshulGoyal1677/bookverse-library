import { afterEach, beforeEach, expect, jest, test } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Books from './Books';

beforeEach(() => {
  localStorage.clear();
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

function renderCatalogue() {
  return render(
    <MemoryRouter>
      <Books />
    </MemoryRouter>
  );
}

test('catalogue renders successfully', () => {
  renderCatalogue();

  expect(
    screen.getByRole('heading', {
      name: 'Explore Our Book Collection'
    })
  ).toBeInTheDocument();

  expect(
    screen.getByRole('textbox', {
      name: 'Search books'
    })
  ).toBeInTheDocument();
});

test('catalogue waits for debounce before filtering', () => {
  renderCatalogue();

  fireEvent.change(
    screen.getByRole('textbox', { name: 'Search books' }),
    { target: { value: 'zzzz-unmatched-title' } }
  );

  expect(
    screen.queryByText('No books found matching your criteria.')
  ).not.toBeInTheDocument();

  act(() => jest.advanceTimersByTime(300));

  expect(
    screen.getByText('No books found matching your criteria.')
  ).toBeInTheDocument();
});

test('clearing the search restores catalogue results', () => {
  renderCatalogue();

  const searchInput = screen.getByRole('textbox', {
    name: 'Search books'
  });

  fireEvent.change(searchInput, {
    target: { value: 'zzzz-unmatched-title' }
  });

  act(() => jest.advanceTimersByTime(300));

  expect(
    screen.getByText('No books found matching your criteria.')
  ).toBeInTheDocument();

  fireEvent.change(searchInput, {
    target: { value: '' }
  });

  act(() => jest.advanceTimersByTime(300));

  expect(
    screen.queryByText('No books found matching your criteria.')
  ).not.toBeInTheDocument();
});

test('whitespace-only search does not hide catalogue results', () => {
  renderCatalogue();

  fireEvent.change(
    screen.getByRole('textbox', { name: 'Search books' }),
    { target: { value: '     ' } }
  );

  act(() => jest.advanceTimersByTime(300));

  expect(
    screen.queryByText('No books found matching your criteria.')
  ).not.toBeInTheDocument();
});

test('catalogue initializes search from URL parameters', () => {
  render(
    <MemoryRouter initialEntries={['/books?search=example']}>
      <Books />
    </MemoryRouter>
  );

  expect(
    screen.getByRole('textbox', { name: 'Search books' })
  ).toHaveValue('example');
});

test('search ignores letter case and surrounding spaces', () => {
  renderCatalogue();

  fireEvent.change(
    screen.getByRole('textbox', { name: 'Search books' }),
    { target: { value: '  ATOMIC HABITS  ' } }
  );

  act(() => jest.advanceTimersByTime(300));

  expect(screen.getByText('Atomic Habits')).toBeInTheDocument();
  expect(screen.queryByText('Clean Code')).not.toBeInTheDocument();
});

test('catalogue supports searching by author name', () => {
  renderCatalogue();

  fireEvent.change(
    screen.getByRole('textbox', { name: 'Search books' }),
    { target: { value: 'Tolkien' } }
  );

  act(() => jest.advanceTimersByTime(300));

  expect(screen.getByText('The Hobbit')).toBeInTheDocument();
  expect(screen.queryByText('Atomic Habits')).not.toBeInTheDocument();
});

test('catalogue displays only books from the selected category', () => {
  renderCatalogue();

  fireEvent.click(
    screen.getByRole('button', { name: 'Fiction' })
  );

  expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
  expect(screen.getByText('To Kill a Mockingbird')).toBeInTheDocument();

  expect(screen.queryByText('Clean Code')).not.toBeInTheDocument();
  expect(screen.queryByText('Atomic Habits')).not.toBeInTheDocument();

  expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
});

test('catalogue sorts books alphabetically by title', () => {
  renderCatalogue();

  fireEvent.change(screen.getByLabelText('Sort by:'), {
    target: { value: 'title-asc' }
  });

  const titles = screen
    .getAllByRole('heading', { level: 3 })
    .map(heading => heading.textContent);

  expect(titles).toEqual([
    'Atomic Habits',
    'Clean Code',
    'Sapiens',
    'The Great Gatsby',
    'The Hobbit',
    'To Kill a Mockingbird'
  ]);
});

test('catalogue sorts books by price in both directions', () => {
  renderCatalogue();

  const sortSelect = screen.getByLabelText('Sort by:');

  fireEvent.change(sortSelect, {
    target: { value: 'price-low' }
  });

  const ascendingTitles = screen
    .getAllByRole('heading', { level: 3 })
    .map(heading => heading.textContent);

  expect(ascendingTitles).toEqual([
    'The Great Gatsby',
    'To Kill a Mockingbird',
    'The Hobbit',
    'Atomic Habits',
    'Sapiens',
    'Clean Code'
  ]);

  fireEvent.change(sortSelect, {
    target: { value: 'price-high' }
  });

  const descendingTitles = screen
    .getAllByRole('heading', { level: 3 })
    .map(heading => heading.textContent);

  expect(descendingTitles).toEqual([
    'Clean Code',
    'Sapiens',
    'Atomic Habits',
    'The Hobbit',
    'To Kill a Mockingbird',
    'The Great Gatsby'
  ]);
});

test('search and category filters work together', () => {
  renderCatalogue();

  fireEvent.click(
    screen.getByRole('button', { name: 'Fiction' })
  );

  const searchInput = screen.getByRole('textbox', {
    name: 'Search books'
  });

  fireEvent.change(searchInput, {
    target: { value: 'Gatsby' }
  });

  act(() => jest.advanceTimersByTime(300));

  expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
  expect(screen.queryByText('To Kill a Mockingbird')).not.toBeInTheDocument();

  fireEvent.change(searchInput, {
    target: { value: 'Atomic Habits' }
  });

  act(() => jest.advanceTimersByTime(300));

  expect(
    screen.getByText('No books found matching your criteria.')
  ).toBeInTheDocument();
});