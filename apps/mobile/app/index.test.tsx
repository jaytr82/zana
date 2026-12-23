import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import ChartScreen from './index';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { storedValues } = vi.hoisted(() => ({ storedValues: new Map<string, string>() }));
vi.mock('@react-native-async-storage/async-storage', () => ({ default: { getItem: vi.fn(async (key: string) => storedValues.get(key) ?? null), setItem: vi.fn(async (key: string, value: string) => { storedValues.set(key, value); }) } }));
vi.mock('expo-router', () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe('mobile public chart', () => {
  it('renders the honest empty state and retains the selected language', async () => {
    storedValues.clear();
    render(<ChartScreen />);
    expect(screen.getByText('No chart entries yet')).toBeTruthy();
    expect(screen.getByText('The first official chart has not been published yet.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Language' }));
    fireEvent.click(screen.getByText('Ndebele'));
    expect(await screen.findByText('Akukabi lengoma eshadini')).toBeTruthy();
    await waitFor(() => expect(AsyncStorage.setItem).toHaveBeenCalledWith('zana.language', 'nd'));
    render(<ChartScreen />);
    expect(await screen.findByText('Akukabi lengoma eshadini')).toBeTruthy();
  });
});
