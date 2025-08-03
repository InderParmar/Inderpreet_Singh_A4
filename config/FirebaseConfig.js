// config/FirebaseConfig.js
// credentials shared with the submission link on blackboard
// Firebase initialization & Firestore client (Week 10)

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey:            "",
  authDomain:        "",
  projectId:         "",
  storageBucket:     "",
  messagingSenderId: "",
  appId:             ""
};

const app = initializeApp(firebaseConfig);
export const FirebaseDB = getFirestore(app);