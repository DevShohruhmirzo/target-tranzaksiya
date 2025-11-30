import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB7EM_lHew7eZRrrLXp9a6fZpAUCXKYb14",
  authDomain: "datas-target.firebaseapp.com",
  projectId: "datas-target",
  storageBucket: "datas-target.firebasestorage.app",
  messagingSenderId: "207678152680",
  appId: "1:207678152680:web:ee960f9466653efe0e0e5d",
  measurementId: "G-LX6ZBSE929"
};

const app = initializeApp(firebaseConfig);
 export const db = getFirestore(app)