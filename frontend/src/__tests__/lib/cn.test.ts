import { cn } from '../../lib/cn';

describe('cn utility', () => {
  it('joins multiple class strings', () => {
    expect(cn('foo', 'bar', 'baz')).toBe('foo bar baz');
  });

  it('filters out falsy values (false, null, undefined)', () => {
    expect(cn('a', false, null, undefined, 'b')).toBe('a b');
  });

  it('returns empty string when all values are falsy', () => {
    expect(cn(false, null, undefined)).toBe('');
  });

  it('returns single class when only one provided', () => {
    expect(cn('only')).toBe('only');
  });

  it('returns empty string when called with no arguments', () => {
    expect(cn()).toBe('');
  });
});
