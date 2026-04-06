// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyDHd4zdXKaGxDlaVJNvhR5jLWUbvuWaBUM',
  authDomain: 'lab2-c33f7.firebaseapp.com',
  projectId: 'lab2-c33f7',
  storageBucket: 'lab2-c33f7.firebasestorage.app',
  messagingSenderId: '26716229333',
  appId: '1:26716229333:web:d72da5f9cdaf69abb79c5c',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };

