import 'server-only'

import { initializeApp, getApps, cert, type ServiceAccount } from 'firebase-admin/app'
import { getAuth, Auth } from 'firebase-admin/auth'

function loadServiceAccount(): ServiceAccount {
  const raw = process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT

  if (raw && raw.trim()) {
    try {
      return JSON.parse(raw)
    } catch {
      throw new Error('Invalid FIREBASE_ADMIN_SERVICE_ACCOUNT (not valid JSON)')
    }
  }

  throw new Error('Missing FIREBASE_ADMIN_SERVICE_ACCOUNT')
}

export class FirebaseAdmin {
  private auth: Auth

  constructor() {
    const appName = 'red-de-alimentos'
    const existing = getApps().find((it) => it.name === appName)

    const firebaseApp =
      existing ??
      initializeApp(
        {
          credential: cert(loadServiceAccount()),
        },
        appName,
      )

    this.auth = getAuth(firebaseApp)
  }

  getAuth(): Auth {
    return this.auth
  }
}
