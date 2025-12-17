import { initializeApp } from "firebase/app";
import { getAuth }from 'firebase/auth'
import { getFirestore }from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyCWm-oloCoyI_GBoz8CIDdaGEpQsSf8Tps",
  authDomain: "vip-team-6ef16.firebaseapp.com",
  projectId: "vip-team-6ef16",
  storageBucket: "vip-team-6ef16.firebasestorage.app",
  messagingSenderId: "286812551138",
  appId: "1:286812551138:web:153ba3fa500fb46809abbb",
};

// Initialize Firebase
const firebaseapp = initializeApp(firebaseConfig);
export const auth = getAuth( firebaseapp )
export const db = getFirestore( firebaseapp )