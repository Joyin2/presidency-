import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: "AIzaSyC54ATmZ5bMx0FqWSaWhqVZnNXlWp2NCAU",
    authDomain: "presidency-4f95c.firebaseapp.com",
    projectId: "presidency-4f95c",
    storageBucket: "presidency-4f95c.firebasestorage.app",
    messagingSenderId: "1011095564244",
    appId: "1:1011095564244:web:2815dc40f97dc5b08ef041",
    measurementId: "G-44WHXZ5DMJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Cloud Storage and get a reference to the service
export const storage = getStorage(app);

export default app;