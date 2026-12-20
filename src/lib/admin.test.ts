import { afterEach, describe, expect, it } from 'vitest';
import {
  ADMIN_SESSION_KEY,
  DEFAULT_ADMIN_PASSCODE,
  adminPasscode,
  isAdminSessionActive,
  lockAdminSession,
  unlockAdminSession,
} from './admin';

afterEach(() => {
  lockAdminSession();
});

describe('admin session gate', () => {
  it('uses the documented default passcode when no env override is set', () => {
    expect(DEFAULT_ADMIN_PASSCODE).toBe('iroko-admin-2026');
    expect(adminPasscode()).toBe(DEFAULT_ADMIN_PASSCODE);
  });

  it('rejects wrong or empty passcodes and trims whitespace', () => {
    expect(unlockAdminSession('')).toBe(false);
    expect(unlockAdminSession('wrong-code')).toBe(false);
    expect(unlockAdminSession('iroko-admin-2026 ')).toBe(true);
  });

  it('unlocks the session and persists it to sessionStorage until locked', () => {
    expect(isAdminSessionActive()).toBe(false);
    expect(unlockAdminSession(DEFAULT_ADMIN_PASSCODE)).toBe(true);
    expect(isAdminSessionActive()).toBe(true);
    expect(window.sessionStorage.getItem(ADMIN_SESSION_KEY)).toBe('unlocked');
    lockAdminSession();
    expect(isAdminSessionActive()).toBe(false);
    expect(window.sessionStorage.getItem(ADMIN_SESSION_KEY)).toBeNull();
  });
});
