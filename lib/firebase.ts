import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyA74Z7YRnhbt1tN0gQ0r0iBue6Z6Ak20js",
    authDomain: "my-app-3dfdc.firebaseapp.com",
    projectId: "my-app-3dfdc",
    storageBucket: "my-app-3dfdc.firebasestorage.app",
    messagingSenderId: "547607537194",
    appId: "1:547607537194:web:302e2b586f61a5941a0553"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
