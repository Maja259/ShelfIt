import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD8ay5_w9qmycGRQuKGsaC1bHn5NF1ZyGo",
  authDomain: "bookapp-19c28.firebaseapp.com",
  projectId: "bookapp-19c28",
  storageBucket: "bookapp-19c28.firebasestorage.app",
  messagingSenderId: "321491161796",
  appId: "1:321491161796:web:065267cb31570c05766f91",
  measurementId: "G-HLW94HQQ4P"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// // 🔥 Кога корисник се најавува/одјавува
// onAuthStateChanged(auth, async (firebaseUser) => {
//   const userStore = useUserStore()
//   await userStore.setUser(firebaseUser)
// })

