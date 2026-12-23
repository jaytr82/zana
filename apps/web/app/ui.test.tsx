// @vitest-environment jsdom
import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ChartHome } from './ui';

describe('public web chart', () => {
  it('renders the honest empty state and updates language selection', async () => {
    const values = new Map<string, string>();
    Object.defineProperty(window, 'localStorage', { configurable: true, value: { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => values.set(key, value) } });
    const chart = render(<ChartHome />);
    expect(screen.getByText('No chart entries yet')).toBeTruthy();
    expect(screen.getByText('The first official chart has not been published yet.')).toBeTruthy();
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'sn' } });
    expect(await screen.findByText('Hapana nziyo pachati parizvino')).toBeTruthy();
    expect(window.localStorage.getItem('zana.language')).toBe('sn');
    chart.unmount();
    render(<ChartHome />);
    expect(await screen.findByText('Hapana nziyo pachati parizvino')).toBeTruthy();
  });
});
