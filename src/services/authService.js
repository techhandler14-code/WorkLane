import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./firebase";

export const registerUser = async ({ firstName, lastName, email, password, role }) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  await setDoc(doc(db, "users", user.uid), {
    firstName,
    lastName,
    email,
    role,
    createdAt: serverTimestamp(),
  });

  return { 
  uid: user.uid, 
  email, 
  firstName, 
  lastName, 
  role,
  createdAt: new Date().toISOString(),
};
};

export const loginUser = async ({ email, password }) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  const userDoc = await getDoc(doc(db, "users", user.uid));
  if (!userDoc.exists()) throw new Error("User record not found");

  const data = userDoc.data();
  return { 
  uid: user.uid, 
  email: user.email, 
  ...data,
  createdAt: data.createdAt?.toDate().toISOString() || null,
};
};

export const logoutUser = async () => {
  await signOut(auth);
};

export const getCurrentUserData = async (uid) => {
  const userDoc = await getDoc(doc(db, "users", uid));
  if (!userDoc.exists()) return null;
  const data = userDoc.data();
  return {
    uid,
    ...data,
    createdAt: data.createdAt?.toDate().toISOString() || null,
  };
};