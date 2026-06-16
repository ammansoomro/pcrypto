/** Password strength heuristics + secure random generation (client-side). */

export interface Strength {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
  color: string;
  percent: number;
}

const LABELS = ["Empty", "Weak", "Fair", "Good", "Strong", "Excellent"];
const COLORS = ["#475569", "#ef4444", "#f59e0b", "#eab308", "#34d399", "#10b981"];

export function strength(pw: string): Strength {
  if (!pw) return { score: 0, label: LABELS[0], color: COLORS[0], percent: 0 };
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 14) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  const score = Math.min(4, s) as Strength["score"];
  const idx = pw.length < 4 ? 1 : Math.max(1, score + (pw.length >= 18 ? 1 : 0));
  const clamped = Math.min(5, idx);
  return {
    score,
    label: LABELS[clamped],
    color: COLORS[clamped],
    percent: Math.min(100, (clamped / 5) * 100),
  };
}

const CHARSET =
  "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*()-_=+[]{}";

/** Cryptographically-strong random password using the Web Crypto API. */
export function randomPassword(length = 20): string {
  const arr = new Uint32Array(length);
  crypto.getRandomValues(arr);
  let out = "";
  for (let i = 0; i < length; i++) {
    out += CHARSET[arr[i] % CHARSET.length];
  }
  return out;
}
