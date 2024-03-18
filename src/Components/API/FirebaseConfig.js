import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCvh4zo6OfAZM--qblxekUndwqvPIY2MO8",
  authDomain: "adhdapp-81087.firebaseapp.com",
  projectId: "adhdapp-81087",
  storageBucket: "adhdapp-81087.appspot.com",
  messagingSenderId: "154544435878",
  appId: "1:154544435878:web:14155a1d284bf98e5f3a67",
  measurementId: "G-FCVDYGEJW9",
};

export const FIREBASE_APP = initializeApp(firebaseConfig);
export const FIRESTORE_DB = getFirestore(FIREBASE_APP);
export const FIREBASE_AUTH = getAuth(FIREBASE_APP);
