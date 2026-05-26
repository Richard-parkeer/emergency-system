import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyBiWCUhozbbfsX5YF3RXdddJPCUbFiy8Wo",
  authDomain: "emergencyapp-34529.firebaseapp.com",
  projectId: "emergencyapp-34529",
  storageBucket: "emergencyapp-34529.firebasestorage.app",
  messagingSenderId: "622472707472",
  appId: "1:622472707472:web:5bef1ef1503483ac314715"
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const auth = getAuth(app)