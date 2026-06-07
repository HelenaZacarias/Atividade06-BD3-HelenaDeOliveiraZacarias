const firebaseConfig = {
    apiKey: "AIzaSyCzuayVYu0BYTA_Cd61OvcXx5y0QoGV4tU",
    authDomain: "bd3-nosql-firestore-1c694.firebaseapp.com",
    projectId: "bd3-nosql-firestore-1c694",
    storageBucket: "bd3-nosql-firestore-1c694.firebasestorage.app",
    messagingSenderId: "536574202828",
    appId: "1:536574202828:web:b08cd997b1d64a31dd0369",
    measurementId: "G-LBYK1ZE7NC"
};


import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const colecao = collection(db, "BD3-NoSQL-Firestore");


export { db, colecao };