
import { initializeApp, getApps, getApp } from 'firebase/app';
// import { getAuth } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';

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
export const signInWithEmailAndPassword = (auth: any, email: string, password: string): Promise<any> => {
    console.log("Mock signInWithEmailAndPassword called with:", { email, password });
    return new Promise((resolve, reject) => {
        if (email === 'john@doe' && password === 'johndoe123') {
            resolve({ user: { uid: 'mock-uid', email } });
        } else {
            const error = new Error("Mock: Invalid credentials") as any;
            error.code = 'auth/invalid-credential';
            reject(error);
        }
    });
};

export const signOut = (auth: any): Promise<void> => {
    console.log("Mock signOut called");
    return Promise.resolve();
};


// Initialize Analytics if running in the browser
if (typeof window !== 'undefined' && firebaseConfig.measurementId) {
  try {
    // getAnalytics(app);
  } catch (error) {
    console.warn("Could not initialize Firebase Analytics", error);
  }
}

export { app, auth };
