import { beforeEach, describe, expect, it } from 'vitest';
import { clearAccessToken, getAccessToken, hasAccessToken, isTokenExpired, setAccessToken } from './session';

const toBase64Url = (value: string): string =>
  btoa(value).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

const createJwt = (payload: Record<string, unknown>): string => {
  const header = toBase64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = toBase64Url(JSON.stringify(payload));
  return `${header}.${body}.signature`;
};

describe('auth session helpers', () => {
  beforeEach(() => {
    clearAccessToken();
  });

  it('detects expired base64url JWT tokens containing "-" or "_"', () => {
    const expiredAtSeconds = Math.floor(Date.now() / 1000) - 60;
    const token = createJwt({
      sub: '~~~~???~~~~', // produces both '-' and '_' in base64url
      exp: expiredAtSeconds,
    });

    expect(token.split('.')[1]).toMatch(/[-_]/);
    expect(isTokenExpired(token)).toBe(true);
  });

  it('treats non-expired base64url JWT tokens as valid', () => {
    const expiresAtSeconds = Math.floor(Date.now() / 1000) + 3600;
    const token = createJwt({
      sub: '~~~~???~~~~',
      exp: expiresAtSeconds,
    });

    setAccessToken(token);
    expect(isTokenExpired(token)).toBe(false);
    expect(hasAccessToken()).toBe(true);
    expect(getAccessToken()).toBe(token);
  });

  it('clears expired token when checking hasAccessToken', () => {
    const expiredToken = createJwt({ exp: Math.floor(Date.now() / 1000) - 10 });
    setAccessToken(expiredToken);

    expect(hasAccessToken()).toBe(false);
    expect(getAccessToken()).toBeNull();
  });
});
