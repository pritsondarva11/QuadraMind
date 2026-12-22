import { initializeApp, getApps } from "firebase/app";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB33pE2Kqwkim1ZF3uHFvd6CTHfpCqRQJ8",
  authDomain: "fitloop-488fa.firebaseapp.com",
  projectId: "fitloop-488fa",
  storageBucket: "fitloop-488fa.firebasestorage.app",
  messagingSenderId: "684701323076",
  appId: "1:684701323076:web:c75c0a76c34d14dd455111",
};

const app = getApps()[0] || initializeApp(firebaseConfig);
const storeRef = doc(getFirestore(app), "fitloop", "store");

export async function loadStore() {
  const snap = await getDoc(storeRef);
  return snap.exists() ? snap.data() : null;
}

export function saveStore(data) {
  return setDoc(storeRef, data);
}