import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  doc,
  updateDoc,
  getDoc,
  deleteDoc,
  increment,
} from "firebase/firestore";
import { db } from "./firebase";

const COLLECTION = "deliverables";

export const createDeliverable = async ({ projectId, name }) => {
  const docRef = await addDoc(collection(db, COLLECTION), {
    projectId,
    name,
    status: "draft",
    currentVersion: 0,
    shareToken: null,
    tokenExpiresAt: null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  await updateDoc(doc(db, "projects", projectId), {
    deliverableCount: increment(1),
  });

  return {
    id: docRef.id,
    projectId,
    name,
    status: "draft",
    currentVersion: 0,
    shareToken: null,
    tokenExpiresAt: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
};

export const getDeliverables = async (projectId) => {
  const q = query(
    collection(db, COLLECTION),
    where("projectId", "==", projectId),
    orderBy("createdAt", "asc")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate().toISOString() || null,
    updatedAt: doc.data().updatedAt?.toDate().toISOString() || null,
  }));
};

export const getDeliverableById = async (deliverableId) => {
  const docSnap = await getDoc(doc(db, COLLECTION, deliverableId));
  if (!docSnap.exists()) return null;
  const data = docSnap.data();
  return {
    id: docSnap.id,
    ...data,
    createdAt: data.createdAt?.toDate().toISOString() || null,
    updatedAt: data.updatedAt?.toDate().toISOString() || null,
  };
};

export const updateDeliverableStatus = async (deliverableId, status) => {
  await updateDoc(doc(db, COLLECTION, deliverableId), {
    status,
    updatedAt: serverTimestamp(),
  });
};

export const updateDeliverableVersion = async (deliverableId, versionNumber) => {
  await updateDoc(doc(db, COLLECTION, deliverableId), {
    currentVersion: versionNumber,
    updatedAt: serverTimestamp(),
  });
};

export const generateShareLink = async (deliverableId, expiryDays = 30) => {
  const { generateShareToken } = await import("../utils/generateShareToken");
  const { calculateExpiryDate } = await import("../utils/generateShareToken");

  const shareToken = generateShareToken();
  const tokenExpiresAt = calculateExpiryDate(expiryDays);

  await updateDoc(doc(db, COLLECTION, deliverableId), {
    shareToken,
    tokenExpiresAt,
    updatedAt: serverTimestamp(),
  });

  return { shareToken, tokenExpiresAt };
};

export const getDeliverableByToken = async (shareToken) => {
  const q = query(
    collection(db, COLLECTION),
    where("shareToken", "==", shareToken)
  );

  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;

  const doc = snapshot.docs[0];
  const data = doc.data();

  // Check if token has expired
  const expiryDate = data.tokenExpiresAt?.toDate?.() || new Date(data.tokenExpiresAt);
  if (new Date() > expiryDate) return null;

  return {
    id: doc.id,
    ...data,
    createdAt: data.createdAt?.toDate().toISOString() || null,
    updatedAt: data.updatedAt?.toDate().toISOString() || null,
    tokenExpiresAt: data.tokenExpiresAt?.toDate?.()?.toISOString?.() || data.tokenExpiresAt,
  };
};

export const deleteDeliverable = async (deliverableId, projectId) => {
  await deleteDoc(doc(db, COLLECTION, deliverableId));

  await updateDoc(doc(db, "projects", projectId), {
    deliverableCount: increment(-1),
  });
};