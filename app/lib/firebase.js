import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC2dS5-RL-OBLF0vTNGzyJyjyH3WrHiHZ8",
  authDomain: "shepherd-f37d1.firebaseapp.com",
  projectId: "shepherd-f37d1",
  storageBucket: "shepherd-f37d1.firebasestorage.app",
  messagingSenderId: "402123172556",
  appId: "1:402123172556:web:faad35ed0c75450a687069",
  measurementId: "G-GG91LMKG7R",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
