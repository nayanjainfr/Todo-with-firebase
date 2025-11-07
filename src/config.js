import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyCFOftGuGnQtEwM5gQHV6gU2G5kYV3Qx8A",
  authDomain: "todo-firebase-64f7f.firebaseapp.com",
  projectId: "todo-firebase-64f7f",
  storageBucket: "todo-firebase-64f7f.firebasestorage.app",
  messagingSenderId: "905438306258",
  appId: "1:905438306258:web:f3832e63bddbad57bcb20b",
  measurementId: "G-NBYRX39626",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const db = getFirestore(app);

export { auth, googleProvider, db };
