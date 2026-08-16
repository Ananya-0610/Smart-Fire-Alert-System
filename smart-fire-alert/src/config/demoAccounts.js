/**
 * Demo account credentials for the Login page.
 * Values come from the frontend environment (never hard-coded here).
 *
 * Supported names (Vite exposes only prefixes listed in vite.config envPrefix):
 * - DEMO_USER_EMAIL / DEMO_USER_PASSWORD
 * - DEMO_ADMIN_EMAIL / DEMO_ADMIN_PASSWORD
 * - or the same keys with a VITE_ prefix
 */
function readEnv(...keys) {
  for (const key of keys) {
    const value = import.meta.env[key];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }
  return "";
}

export function getDemoAccounts() {
  return {
    user: {
      label: "Demo User",
      email: readEnv("DEMO_USER_EMAIL", "VITE_DEMO_USER_EMAIL"),
      password: readEnv("DEMO_USER_PASSWORD", "VITE_DEMO_USER_PASSWORD"),
    },
    admin: {
      label: "Demo Admin",
      email: readEnv("DEMO_ADMIN_EMAIL", "VITE_DEMO_ADMIN_EMAIL"),
      password: readEnv("DEMO_ADMIN_PASSWORD", "VITE_DEMO_ADMIN_PASSWORD"),
    },
  };
}

export function isDemoAccountConfigured(account) {
  return Boolean(account?.email && account?.password);
}
