import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBLRqVKfB0utzx65SjMY42tYh78lA1cFvY",
  authDomain: "alumnify1.firebaseapp.com",
  projectId: "alumnify1",
  storageBucket: "alumnify1.appspot.com",
  messagingSenderId: "903637723406",
  appId: "1:903637723406:web:9193fdb9d36eefff598f5f",
  measurementId: "G-LYYE83MV8W",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, analytics, db };
