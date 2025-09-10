import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCU3kIfagNFfU4Misi_q8Vwhypi8zgs_a4",
  authDomain: "student-advisor-28e17.firebaseapp.com",
  projectId: "student-advisor-28e17",
  storageBucket: "student-advisor-28e17.firebasestorage.app",
  messagingSenderId: "73525613089",
  appId: "1:73525613089:web:0bdde9d5c4fccf5f360960",
  measurementId: "G-C13P8X9TCT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
const auth = getAuth(app);

export { auth };
