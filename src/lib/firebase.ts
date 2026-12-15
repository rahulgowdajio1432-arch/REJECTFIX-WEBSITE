import { initializeApp } from 'firebase/app';
import { AppCheck, ReCaptchaV3Provider, initializeAppCheck } from 'firebase/app-check';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const FIREBASE_PROJECT_ID = firebaseConfig.projectId;

let appCheckInstance: AppCheck | null = null;

/**
 * Safely initializes Firebase App Check once when a valid reCAPTCHA site key
 * is configured via VITE_FIREBASE_APP_CHECK_SITE_KEY or firebase-applet-config.json.
 * Skips silently when unconfigured so Auth and Firestore remain functional.
 */
export function initOptionalAppCheck(): AppCheck | null {
  if (appCheckInstance || typeof window === 'undefined') {
    return appCheckInstance;
  }

  const envKey =
    typeof import.meta.env.VITE_FIREBASE_APP_CHECK_SITE_KEY === 'string'
      ? import.meta.env.VITE_FIREBASE_APP_CHECK_SITE_KEY.trim()
      : '';
  const cfgKey =
    'recaptchaSiteKey' in firebaseConfig &&
    typeof (firebaseConfig as { recaptchaSiteKey?: unknown }).recaptchaSiteKey === 'string'
      ? String((firebaseConfig as { recaptchaSiteKey?: string }).recaptchaSiteKey).trim()
      : '';

  const siteKey = envKey || cfgKey;
  if (!siteKey) {
    return null;
  }

  try {
    if (import.meta.env.DEV) {
      const debugToken = import.meta.env.VITE_FIREBASE_APPCHECK_DEBUG_TOKEN;
      if (typeof debugToken === 'string' && debugToken.trim().length > 0) {
        (self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN?: string | boolean }).FIREBASE_APPCHECK_DEBUG_TOKEN =
          debugToken.trim() === 'true' ? true : debugToken.trim();
      }
    }

    appCheckInstance = initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(siteKey),
      isTokenAutoRefreshEnabled: true,
    });
    return appCheckInstance;
  } catch {
    return null;
  }
}

void initOptionalAppCheck();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface SafeFirestoreError {
  code: string;
  operationType: OperationType;
  collection: string;
}

/**
 * Extracts a privacy-safe diagnostic summary without logging UIDs, emails,
 * tokens, or personal document payloads to the browser console.
 */
export function logSafeFirestoreError(
  error: unknown,
  operationType: OperationType,
  collection: string
): SafeFirestoreError {
  let code = 'firestore/operation-failed';
  if (typeof error === 'object' && error !== null && 'code' in error && (error as { code?: unknown }).code) {
    code = String((error as { code?: unknown }).code).slice(0, 64);
  } else if (error instanceof Error && /offline/i.test(error.message)) {
    code = 'unavailable';
  }

  const summary: SafeFirestoreError = {
    code,
    operationType,
    collection,
  };

  if (import.meta.env.DEV) {
    console.warn('[ARJIMITRA Firestore]', `${summary.operationType}:${summary.collection}`, summary.code);
  }

  return summary;
}
