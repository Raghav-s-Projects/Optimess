import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBIFdzcYDpo9WTuVlJ0VP-hIwlfWyhVp0M",
    authDomain: "optimess-26fc0.firebaseapp.com",
    projectId: "optimess-26fc0",
    storageBucket: "optimess-26fc0.firebasestorage.app",
    messagingSenderId: "167220214582",
    appId: "1:167220214582:web:36e0d25dd7fb5d91a91197",
    measurementId: "G-F4YPL3GR13"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };