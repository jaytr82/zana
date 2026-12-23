import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import ChartScreen from './index';
import AsyncStorage from '@react-native-async-storage/async-storage';

vi.mock('@react-native-async-storage/async-storage', () => ({ default: { getItem: vi.fn().mockResolvedValue(null), setItem: vi.fn().mockResolvedValue(undefined) } }));

describe('mobile public chart', () => {
  it('renders the honest empty state and retains the selected language', async () => {
    render(<ChartScreen />);
    expect(screen.getByText('No chart entries yet')).toBeTruthy();
    expect(screen.getByText('The first official chart has not been published yet.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Language' }));
    fireEvent.click(screen.getByText('Ndebele'));
    expect(await screen.findByText('Akukabi lengoma eshadini')).toBeTruthy();
    await waitFor(() => expect(AsyncStorage.setItem).toHaveBeenCalledWith('zana.language', 'nd'));
  });
});
