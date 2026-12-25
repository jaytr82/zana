import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import AccountScreen from './account';

const mocks = vi.hoisted(() => ({
  listener: null as ((event: string, session: { user: { email: string } } | null) => void) | null,
  getSession: vi.fn(), onAuthStateChange: vi.fn(), signInWithPassword: vi.fn(), signUp: vi.fn(),
  signOut: vi.fn(), unsubscribe: vi.fn(),
}));
const values = vi.hoisted(() => new Map<string, string>());
vi.mock('../lib/supabase', () => ({ supabase: { auth: mocks } }));
vi.mock('@react-native-async-storage/async-storage', () => ({ default: { getItem: vi.fn(async (key: string) => values.get(key) ?? null), setItem: vi.fn(async (key: string, value: string) => { values.set(key, value); }) } }));
vi.mock('expo-linking', () => ({ createURL: vi.fn(() => 'zana://auth/callback') }));

describe('mobile account', () => {
  beforeEach(() => {
    values.clear();
    vi.clearAllMocks();
    mocks.getSession.mockResolvedValue({ data: { session: null } });
    mocks.onAuthStateChange.mockImplementation((listener) => { mocks.listener = listener; return { data: { subscription: { unsubscribe: mocks.unsubscribe } } }; });
    mocks.signInWithPassword.mockResolvedValue({ error: null });
    mocks.signUp.mockResolvedValue({ data: { session: null }, error: null });
  });
  afterEach(cleanup);

  it('shows a localized rejected-credentials message', async () => {
    mocks.signInWithPassword.mockResolvedValue({ error: { code: 'invalid_credentials' } });
    render(<AccountScreen />);
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'listener@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrong-password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect((await screen.findByText('The email or password was not accepted.')).textContent).toBeTruthy();
  });

  it('creates an account and reports email confirmation', async () => {
    render(<AccountScreen />);
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'new-listener@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'a-strong-password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create account' }));
    expect(await screen.findByText('Check your email to confirm your account.')).toBeTruthy();
    await waitFor(() => expect(mocks.signUp).toHaveBeenCalledWith({ email: 'new-listener@example.com', password: 'a-strong-password', options: { emailRedirectTo: 'zana://auth/callback' } }));
  });

  it('restores a session and signs out', async () => {
    mocks.getSession.mockResolvedValue({ data: { session: { user: { email: 'listener@example.com' } } } });
    mocks.signOut.mockImplementation(async () => { mocks.listener?.('SIGNED_OUT', null); return { error: null }; });
    render(<AccountScreen />);
    expect(await screen.findByText('listener@example.com')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Sign out' }));
    await waitFor(() => expect(screen.getByLabelText('Email')).toBeTruthy());
  });

  it('offers email and password as the available account methods', () => {
    render(<AccountScreen />);
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Create account' })).toBeTruthy();
    expect(screen.queryByText('Continue with Google')).toBeNull();
    expect(screen.queryByText('Continue with Apple')).toBeNull();
    expect(screen.queryByLabelText('Phone number')).toBeNull();
  });
});
