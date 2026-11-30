import { formatValidationError } from '../src/utils/format.js';

describe('formatValidationError', () => {
  it('returns a default message when errors is missing', () => {
    expect(formatValidationError()).toBe('Validation failed');
    expect(formatValidationError(null)).toBe('Validation failed');
  });

  it('joins Zod-style issue messages', () => {
    const result = formatValidationError({
      issues: [{ message: 'Required' }, { message: 'Invalid email' }],
    });
    expect(result).toBe('Required, Invalid email');
  });

  it('stringifies non-issue error objects', () => {
    expect(formatValidationError({ code: 'ERR' })).toBe('{"code":"ERR"}');
  });
});
