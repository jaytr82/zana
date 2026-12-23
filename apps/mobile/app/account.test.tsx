import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import AccountScreen from './account';
import { openAuthSessionAsync } from 'expo-web-browser';

const mocks = vi.hoisted(() => ({
  listener: null as ((event: string, session: { user: { email: string } } | null) => void) | null,
  getSession: vi.fn(), onAuthStateChange: vi.fn(), signInWithPassword: vi.fn(), signUp: vi.fn(),
  signInWithOtp: vi.fn(), verifyOtp: vi.fn(), signInWithOAuth: vi.fn(), exchangeCodeForSession: vi.fn(), signOut: vi.fn(), unsubscribe: vi.fn(),
}));
const values = vi.hoisted(() => new Map<string, string>());
vi.mock('../lib/supabase', () => ({ supabase: { auth: mocks } }));
vi.mock('@react-native-async-storage/async-storage', () => ({ default: { getItem: vi.fn(async (key: string) => values.get(key) ?? null), setItem: vi.fn(async (key: string, value: string) => { values.set(key, value); }) } }));
vi.mock('expo-linking', () => ({ createURL: vi.fn(() => 'zana://auth/callback'), parse: vi.fn(() => ({ queryParams: { code: 'pkce-code' } })) }));
vi.mock('expo-web-browser', () => ({ maybeCompleteAuthSession: vi.fn(), openAuthSessionAsync: vi.fn() }));

describe('mobile account', () => {
  beforeEach(() => {
    values.clear();
    vi.clearAllMocks();
    mocks.getSession.mockResolvedValue({ data: { session: null } });
    mocks.onAuthStateChange.mockImplementation((listener) => { mocks.listener = listener; return { data: { subscription: { unsubscribe: mocks.unsubscribe } } }; });
    mocks.signInWithPassword.mockResolvedValue({ error: null });
    mocks.signUp.mockResolvedValue({ data: { session: null }, error: null });
    mocks.signInWithOtp.mockResolvedValue({ error: null });
    mocks.verifyOtp.mockResolvedValue({ error: null });
    mocks.signInWithOAuth.mockResolvedValue({ data: { url: 'https://supabase.example/auth/v1/authorize?provider=google' }, error: null });
    mocks.exchangeCodeForSession.mockResolvedValue({ error: null });
    vi.mocked(openAuthSessionAsync).mockResolvedValue({ type: 'success', url: 'zana://auth/callback?code=pkce-code' });
  });
  afterEach(cleanup);

  it('shows a localized rejected-credentials message', async () => {
    mocks.signInWithPassword.mockResolvedValue({ error: { code: 'invalid_credentials' } });
    render(<AccountScreen />);
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'listener@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrong-password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect((await screen.findByText('The email, phone number, password, or code was not accepted.')).textContent).toBeTruthy();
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

  it('sends and verifies a phone one-time code', async () => {
    render(<AccountScreen />);
    fireEvent.change(screen.getByLabelText('Phone number'), { target: { value: '+263771234567' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send phone code' }));
    expect(await screen.findByText('A verification code has been sent.')).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Verification code'), { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: 'Verify code' }));
    await waitFor(() => expect(mocks.verifyOtp).toHaveBeenCalledWith({ phone: '+263771234567', token: '123456', type: 'sms' }));
  });

  it('exchanges the OAuth redirect code for a Supabase session', async () => {
    render(<AccountScreen />);
    fireEvent.click(screen.getByRole('button', { name: 'Continue with Google' }));
    await waitFor(() => expect(mocks.signInWithOAuth).toHaveBeenCalledWith({ provider: 'google', options: { redirectTo: 'zana://auth/callback', skipBrowserRedirect: true } }));
    await waitFor(() => expect(mocks.exchangeCodeForSession).toHaveBeenCalledWith('pkce-code'));
  });
});
