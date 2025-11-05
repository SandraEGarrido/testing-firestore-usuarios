// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCbkt-B66lFV4tMWoZIy-76FTjcw6yyS4M",
  authDomain: "testing-de-ifes-2b681.firebaseapp.com",
  projectId: "testing-de-ifes-2b681",
  storageBucket: "testing-de-ifes-2b681.firebasestorage.app",
  messagingSenderId: "955410979374",
  appId: "1:955410979374:web:60e842b65ec49e0a699dbf"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app)

connectFirestoreEmulator(db, "localhost", 8080);

export { db };


