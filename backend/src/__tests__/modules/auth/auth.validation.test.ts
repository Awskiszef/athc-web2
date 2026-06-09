import { registerSchema, loginSchema, refreshSchema } from '../../../modules/auth/auth.validation';

describe('auth validation schemas', () => {
  describe('registerSchema', () => {
    it('validates a correct registration payload', () => {
      const input = { body: { email: 'user@test.com', password: 'password123' } };
      const result = registerSchema.parse(input);
      expect(result.body.email).toBe('user@test.com');
      expect(result.body.password).toBe('password123');
    });

    it('accepts optional role field', () => {
      const input = { body: { email: 'user@test.com', password: 'password123', role: 'ADMIN' } };
      const result = registerSchema.parse(input);
      expect(result.body.role).toBe('ADMIN');
    });

    it('rejects invalid email', () => {
      const input = { body: { email: 'not-an-email', password: 'password123' } };
      expect(() => registerSchema.parse(input)).toThrow();
    });

    it('rejects password shorter than 8 characters', () => {
      const input = { body: { email: 'user@test.com', password: 'short' } };
      expect(() => registerSchema.parse(input)).toThrow();
    });

    it('rejects invalid role values', () => {
      const input = { body: { email: 'user@test.com', password: 'password123', role: 'SUPERADMIN' } };
      expect(() => registerSchema.parse(input)).toThrow();
    });
  });

  describe('loginSchema', () => {
    it('validates a correct login payload', () => {
      const input = { body: { email: 'user@test.com', password: 'p' } };
      const result = loginSchema.parse(input);
      expect(result.body.email).toBe('user@test.com');
    });

    it('rejects empty password', () => {
      const input = { body: { email: 'user@test.com', password: '' } };
      expect(() => loginSchema.parse(input)).toThrow();
    });

    it('rejects invalid email', () => {
      const input = { body: { email: 'bad', password: 'anything' } };
      expect(() => loginSchema.parse(input)).toThrow();
    });
  });

  describe('refreshSchema', () => {
    it('validates a correct refresh payload', () => {
      const input = { body: { refreshToken: 'some-refresh-token' } };
      const result = refreshSchema.parse(input);
      expect(result.body.refreshToken).toBe('some-refresh-token');
    });

    it('rejects empty refreshToken', () => {
      const input = { body: { refreshToken: '' } };
      expect(() => refreshSchema.parse(input)).toThrow();
    });
  });
});
