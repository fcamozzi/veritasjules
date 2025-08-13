
import { initializeApp, getApps, getApp } from 'firebase/app';
// import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  // In a real app, you would use environment variables
  // apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  // authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  // projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  // storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  // messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  // appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  // measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const auth = getAuth(app);
const auth = {}; // Mock auth object

// Mocked auth functions
export const signInWithEmailAndPassword = (_auth: Record<string, unknown>, email: string, password: string): Promise<{ user: Record<string, unknown> }> => {
    console.log("Mock signInWithEmailAndPassword called with:", { email, password });
    return new Promise((resolve, reject) => {
        if (email === 'john@doe' && password === 'johndoe123') {
            resolve({ user: { uid: 'mock-uid', email } });
        } else {
            const error = new Error("Mock: Invalid credentials") as Error & { code?: string };
            error.code = 'auth/invalid-credential';
            reject(error);
        }
    });
};

export const signOut = (_auth: Record<string, unknown>): Promise<void> => {
    console.log("Mock signOut called");
    return Promise.resolve();
};


// Analytics is not initialized because Firebase is not configured.

export { app, auth };
