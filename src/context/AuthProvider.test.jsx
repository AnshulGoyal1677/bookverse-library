import { beforeEach, describe, expect, test } from '@jest/globals';
import { act, renderHook } from '@testing-library/react';
import AuthProvider from './AuthProvider';
import { useAuth } from '../hooks/useAuth';

const account = {
  name: 'Reader',
  email: 'reader@example.com',
  password: 'demo123'
};

beforeEach(() => localStorage.clear());

function auth() {
  return renderHook(() => useAuth(), { wrapper: AuthProvider });
}

describe('AuthProvider', () => {

  test('starts as guest', () => {
    expect(auth().result.current.currentUser).toBeNull();
  });

  test('registers and rejects duplicate email', () => {
    const { result } = auth();

    expect(result.current.signup(account).success).toBe(true);
    expect(result.current.signup(account).success).toBe(false);
  });

  test('rejects invalid registration', () => {
    const { result } = auth();

    expect(result.current.signup({ ...account, email: 'bad' }).success).toBe(false);
  });

  test('rejects null registration data', () => {
    const { result } = auth();

    expect(result.current.signup(null).success).toBe(false);
  });

  test('rejects missing registration fields', () => {
    const { result } = auth();

    expect(result.current.signup({ name: 'Reader' }).success).toBe(false);
  });

  test('rejects non-string email', () => {
    const { result } = auth();

    expect(result.current.signup({ ...account, email: 123 }).success).toBe(false);
  });

  test('rejects password shorter than 6 characters', () => {
    const { result } = auth();

    expect(result.current.signup({ ...account, password: '123' }).success).toBe(false);
  });

  test('logs in and stores only public session fields', () => {
    const { result } = auth();

    result.current.signup(account);

    act(() => {
      result.current.login(account.email, account.password);
    });

    expect(result.current.currentUser.email).toBe(account.email);

    expect(
      JSON.parse(localStorage.getItem('bookverse_session'))
    ).not.toHaveProperty('password');
  });

  test('rejects wrong password', () => {
    const { result } = auth();

    result.current.signup(account);

    expect(result.current.login(account.email, 'wrong').success).toBe(false);
    expect(result.current.currentUser).toBeNull();
  });

  test('restores session and logs out', () => {
    localStorage.setItem(
      'bookverse_session',
      JSON.stringify({ name: account.name, email: account.email })
    );

    const { result } = auth();

    expect(result.current.currentUser.email).toBe(account.email);

    act(() => {
      result.current.logout();
    });

    expect(result.current.currentUser).toBeNull();
    expect(localStorage.getItem('bookverse_session')).toBeNull();
  });

});