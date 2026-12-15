/**
 * Validates that an external portal URL uses strict HTTPS protocol and valid URL syntax.
 * Blocks javascript:, data:, vbscript:, http:, or malformed URLs.
 */
export function isSafeExternalUrl(rawUrl: string): boolean {
  if (typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Safely parses stored checklist JSON from localStorage and verifies it is a
 * plain Record<number, boolean> object. Invalid shapes fall back to {}.
 */
export function parseChecklistStorage(raw: string | null): Record<number, boolean> {
  if (!raw || typeof raw !== 'string') return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const clean: Record<number, boolean> = {};
    for (const [key, val] of Object.entries(parsed as Record<string, unknown>)) {
      if (/^\d+$/.test(key) && typeof val === 'boolean') {
        const idx = Number(key);
        if (Number.isSafeInteger(idx) && idx >= 0 && idx < 200) {
          clean[idx] = val;
        }
      }
    }
    return clean;
  } catch {
    return {};
  }
}

/**
 * Detects sensitive citizen identifiers (Aadhaar, PAN, IFSC, mobile numbers,
 * bank account sequences, or numeric OTP strings) in user-entered help text.
 */
export function detectSensitiveCitizenPii(text: string): boolean {
  if (typeof text !== 'string' || !text.trim()) return false;
  const aadhaarLike = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/;
  const panLike = /\b[A-Z]{5}\d{4}[A-Z]\b/i;
  const ifscLike = /\b[A-Z]{4}0[A-Z0-9]{6}\b/i;
  const indianPhoneLike = /(?:\+91[\s-]?)?\b[6-9]\d{9}\b/;
  const bankAccLike = /\b\d{11,18}\b/;
  const otpLike = /\botp\b[\s:=-]*\d{4,8}\b/i;

  return (
    aadhaarLike.test(text) ||
    panLike.test(text) ||
    ifscLike.test(text) ||
    indianPhoneLike.test(text) ||
    bankAccLike.test(text) ||
    otpLike.test(text)
  );
}

/**
 * Clears locally stored ARJIMITRA document checklist tick-marks while preserving
 * unrelated browser data. Returns the count of cleared checklist entries.
 */
export function clearLocalCitizenChecklists(): number {
  if (typeof window === 'undefined' || !window.localStorage) return 0;
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith('rejectfix_chk_')) {
        keysToRemove.push(k);
      }
    }
    keysToRemove.forEach((k) => window.localStorage.removeItem(k));
    return keysToRemove.length;
  } catch {
    return 0;
  }
}

/**
 * Generates deterministic non-sequential RFX-KA-... citizen reference code from UID.
 */
export function generateCitizenCode(uid: string): string {
  let hash = 2166136261;
  for (let i = 0; i < uid.length; i++) {
    hash ^= uid.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const alnum = Math.abs(hash).toString(36).toUpperCase().padStart(6, '0').slice(0, 8);
  const suffix = uid
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 2)
    .padEnd(2, 'X');
  return `RFX-KA-${alnum}${suffix}`.slice(0, 17);
}

