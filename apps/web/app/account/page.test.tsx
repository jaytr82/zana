// @vitest-environment jsdom
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AccountPage from './page';

const mocks = vi.hoisted(() => ({
  listener: null as ((event: string, session: { user: { email: string } } | null) => void) | null,
  getSession: vi.fn(),
  onAuthStateChange: vi.fn(),
  signInWithPassword: vi.fn(),
  signUp: vi.fn(),
  signOut: vi.fn(),
  unsubscribe: vi.fn(),
}));

vi.mock('../../lib/supabase/browser', () => ({ getSupabaseBrowserClient: () => ({ auth: mocks }) }));

describe('web account', () => {
  afterEach(cleanup);
  beforeEach(() => {
    Object.defineProperty(window, 'localStorage', { configurable: true, value: { getItem: () => 'en', setItem: () => undefined } });
    vi.clearAllMocks();
    mocks.listener = null;
    mocks.getSession.mockResolvedValue({ data: { session: null } });
    mocks.onAuthStateChange.mockImplementation((listener) => { mocks.listener = listener; return { data: { subscription: { unsubscribe: mocks.unsubscribe } } }; });
    mocks.signInWithPassword.mockResolvedValue({ error: null });
    mocks.signUp.mockResolvedValue({ data: { session: null }, error: null });
  });

  it('shows a localized rejected-credentials message', async () => {
    mocks.signInWithPassword.mockResolvedValue({ error: { code: 'invalid_credentials' } });
    render(<AccountPage />);
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'listener@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'incorrect-password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect((await screen.findByRole('alert')).textContent).toBe('The email or password was not accepted.');
  });

  it('creates an account and explains email confirmation when the provider requires it', async () => {
    render(<AccountPage />);
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'new-listener@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'a-strong-password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create account' }));
    expect(await screen.findByText('Check your email to confirm your account.')).toBeTruthy();
    await waitFor(() => expect(mocks.signUp).toHaveBeenCalledWith({ email: 'new-listener@example.com', password: 'a-strong-password', options: { emailRedirectTo: `${window.location.origin}/auth/callback` } }));
  });

  it('restores an existing session and signs out', async () => {
    mocks.getSession.mockResolvedValue({ data: { session: { user: { email: 'listener@example.com' } } } });
    mocks.signOut.mockImplementation(async () => { mocks.listener?.('SIGNED_OUT', null); return { error: null }; });
    render(<AccountPage />);
    expect(await screen.findByText('listener@example.com')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Sign out' }));
    await waitFor(() => expect(screen.getByLabelText('Email')).toBeTruthy());
  });

  it('offers email and password as the available account methods', () => {
    render(<AccountPage />);
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Create account' })).toBeTruthy();
    expect(screen.queryByText('Continue with Google')).toBeNull();
    expect(screen.queryByText('Continue with Apple')).toBeNull();
    expect(screen.queryByLabelText('Phone number')).toBeNull();
  });
});
