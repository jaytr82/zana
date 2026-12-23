import { describe, expect, it } from 'vitest';
import { messages } from '@zana/core';

describe('public chart content', () => {
  it('states that the chart is unpublished and contains no fabricated entries', () => {
    expect(messages.en.unpublished).toContain('has not been published');
    expect(messages.en.emptyTitle).toBe('No chart entries yet');
  });
});
