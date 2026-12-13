import { beforeEach, describe, expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import AuthProvider from '../context/AuthProvider';
import ProtectedRoute from './ProtectedRoute';
beforeEach(() => localStorage.clear());
function renderRoute() {
  return render(<AuthProvider><MemoryRouter initialEntries={['/private']}><Routes><Route path="/private" element={<ProtectedRoute><h1>Private profile</h1></ProtectedRoute>} /><Route path="/login" element={<h1>Login page</h1>} /></Routes></MemoryRouter></AuthProvider>);
}
describe('ProtectedRoute', () => {
  test('redirects guests', () => { renderRoute(); expect(screen.getByRole('heading', { name: 'Login page' })).toBeInTheDocument(); });
  test('allows a saved session', () => { localStorage.setItem('bookverse_session', JSON.stringify({ email: 'reader@example.com' })); renderRoute(); expect(screen.getByRole('heading', { name: 'Private profile' })).toBeInTheDocument(); });
});
