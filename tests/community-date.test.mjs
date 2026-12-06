import assert from 'node:assert/strict';
import test from 'node:test';
import {
  formatCommunityDate,
  formatCommunityDateRange,
} from '../lib/community-date.ts';

test('community dates remain calendar dates across viewer timezones', () => {
  assert.equal(formatCommunityDate('2026-12-06'), '6 Dec 2026');
  assert.equal(
    formatCommunityDateRange('2026-12-06', '2026-12-08'),
    '6–8 Dec 2026',
  );
  assert.equal(
    formatCommunityDateRange('2026-12-30', '2027-01-02'),
    '30 Dec 2026 – 2 Jan 2027',
  );
});
