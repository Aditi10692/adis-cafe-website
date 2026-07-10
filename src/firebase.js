import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBqZCuFVlSgOUp46Y2ic32oKVntylE6cds",
  authDomain: "adis-cafe-webapp.firebaseapp.com",
  projectId: "adis-cafe-webapp",
  storageBucket: "adis-cafe-webapp.firebasestorage.app",
  messagingSenderId: "835931060623",
  appId: "1:835931060623:web:d948f21b03d99a322c33fa",
  measurementId: "G-RTQLWEEZE8"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);