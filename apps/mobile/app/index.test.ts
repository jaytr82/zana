import { describe, expect, it } from 'vitest';
import { messages } from '@zana/core';
describe('mobile public chart', () => {
  it('shows the unpublished chart empty state without ranked entries', () => {
    expect(messages.en.unpublished).toContain('has not been published');
    expect(messages.en.emptyTitle).toBe('No chart entries yet');
  });
});
