
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// Check if we have valid config, otherwise use mock for development
const isConfigValid = !!process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

const app = getApps().length > 0 ? getApp() : initializeApp(
  isConfigValid ? firebaseConfig : {
    apiKey: "mock-api-key",
    authDomain: "disciplinex-mock.firebaseapp.com",
    projectId: "disciplinex-mock",
    storageBucket: "disciplinex-mock.appspot.com",
    messagingSenderId: "000000000000",
    appId: "1:000000000000:web:mockid"
  }
);

const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { auth, db, googleProvider, isConfigValid };
