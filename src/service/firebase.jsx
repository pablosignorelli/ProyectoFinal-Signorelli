import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBZe0D9l69mE-49hYQ4MCygCqdKeXjjhII",
  authDomain: "coder-flex-signorelli.firebaseapp.com",
  projectId: "coder-flex-signorelli",
  storageBucket: "coder-flex-signorelli.firebasestorage.app",
  messagingSenderId: "285326394090",
  appId: "1:285326394090:web:5b65fc589c77965be60d93",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
