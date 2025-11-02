/** @format */

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBZ9TlmMDJgrk-gVSMxTe6QBqqOt7hpZfI",
  authDomain: "facepage-c69f3.firebaseapp.com",
  projectId: "facepage-c69f3",
  storageBucket: "facepage-c69f3.firebasestorage.app",
  messagingSenderId: "822385803523",
  appId: "1:822385803523:web:23839b4cd871e98f3ee936",
  measurementId: "G-M6ECRSZG1Q",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
