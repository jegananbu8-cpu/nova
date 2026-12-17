/**
 * Trusted Backend Script (Run locally with Firebase Admin SDK — NEVER import in frontend code)
 *
 * firebase-admin is a development dependency; install project dependencies first.
 * Usage:
 *   1. Download a Service Account JSON from Firebase Console > Project Settings > Service accounts
 *   2. Set GOOGLE_APPLICATION_CREDENTIALS=/path/to/serviceAccountKey.json
 *   3. Run:
 *      node scripts/setAdminClaim.mjs <USER_UID> true
 */

import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const [uid, flag = 'true'] = process.argv.slice(2);

if (!uid) {
  console.error('Usage: node scripts/setAdminClaim.mjs <USER_UID> [true|false]');
  process.exit(1);
}

initializeApp({
  credential: applicationDefault(),
});

const isAdmin = flag === 'true';

await getAuth().setCustomUserClaims(uid, { admin: isAdmin });
console.log(`Updated custom claims for user ${uid}: { admin: ${isAdmin} }`);
console.log('The user must sign out and sign back in (or refresh their ID token) for claims to take effect.');
