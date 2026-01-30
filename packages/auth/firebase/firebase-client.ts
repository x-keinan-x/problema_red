import { initializeApp } from 'firebase/app'
import { getAuth, Auth } from 'firebase/auth'

export class FirebaseClient {
  private auth: Auth

  constructor() {
    const firebaseConfig = {
      apiKey: process.env.FIREBASE_API_KEY,
      authDomain: `${process.env.FIREBASE_PROJECT_ID}.firebaseapp.com`,
      projectId: process.env.FIREBASE_PROJECT_ID,
    }

    const app = initializeApp(firebaseConfig)
    this.auth = getAuth(app)
  }

  getAuth(): Auth {
    return this.auth
  }
}
