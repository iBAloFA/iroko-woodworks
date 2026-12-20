export const DEFAULT_ADMIN_PASSCODE = 'iroko-admin-2026';

export const ADMIN_SESSION_KEY = 'iroko.admin.session.v1';

/** Override with VITE_ADMIN_PASSCODE at build time. This is a client-side gate, not server security. */
export const adminPasscode = () => {
  const configured = import.meta.env.VITE_ADMIN_PASSCODE;
  return typeof configured === 'string' && configured.trim() ? configured.trim() : DEFAULT_ADMIN_PASSCODE;
};

export const isAdminSessionActive = () => {
  try {
    return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'unlocked';
  } catch {
    return false;
  }
};

export const unlockAdminSession = (code: string) => {
  if (code.trim() !== adminPasscode()) return false;
  try {
    window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'unlocked');
  } catch {
    // session storage may be unavailable; the in-memory unlock still works
  }
  return true;
};

export const lockAdminSession = () => {
  try {
    window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch {
    // ignore
  }
};
