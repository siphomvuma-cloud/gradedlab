// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import{auth} from "firebase"

const firebaseConfig = {
  apiKey: "AIzaSyCkB5M-5TlajBuNP4mnz9g5b8f5EdwgxTM",
  authDomain: "gradedlab-59328.firebaseapp.com",
  projectId: "gradedlab-59328",
  storageBucket: "gradedlab-59328.firebasestorage.app",
  messagingSenderId: "366850299995",
  appId: "1:366850299995:web:b2332601f29f301bfd077e",
  measurementId: "G-7SD012S4R6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db,app };