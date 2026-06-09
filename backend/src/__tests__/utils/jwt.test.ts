import { signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken, JwtPayload } from '../../utils/jwt';

describe('JWT utilities', () => {
  const payload: JwtPayload = { sub: 'user-123', role: 'ADMIN' };

  describe('signAccessToken / verifyAccessToken', () => {
    it('signs and verifies an access token', () => {
      const token = signAccessToken(payload);
      expect(typeof token).toBe('string');
      expect(token.split('.')).toHaveLength(3);

      const decoded = verifyAccessToken(token);
      expect(decoded.sub).toBe('user-123');
      expect(decoded.role).toBe('ADMIN');
    });

    it('throws for an invalid access token', () => {
      expect(() => verifyAccessToken('invalid.token.value')).toThrow();
    });
  });

  describe('signRefreshToken / verifyRefreshToken', () => {
    it('signs and verifies a refresh token', () => {
      const token = signRefreshToken(payload);
      expect(typeof token).toBe('string');

      const decoded = verifyRefreshToken(token);
      expect(decoded.sub).toBe('user-123');
      expect(decoded.role).toBe('ADMIN');
    });

    it('throws for an invalid refresh token', () => {
      expect(() => verifyRefreshToken('bad-token')).toThrow();
    });

    it('access token cannot be verified as refresh token', () => {
      const accessToken = signAccessToken(payload);
      expect(() => verifyRefreshToken(accessToken)).toThrow();
    });
  });
});
