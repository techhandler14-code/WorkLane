import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "./firebase";

const COLLECTION = "revisions";

export const createRevisionRequest = async ({
  deliverableId,
  versionNumber,
  reason,
}) => {
  const docRef = await addDoc(collection(db, COLLECTION), {
    deliverableId,
    versionNumber,
    reason,
    requestedAt: serverTimestamp(),
    resolvedAt: null,
  });

  return {
    id: docRef.id,
    deliverableId,
    versionNumber,
    reason,
    requestedAt: new Date().toISOString(),
    resolvedAt: null,
  };
};

export const getRevisions = async (deliverableId) => {
  const q = query(
    collection(db, COLLECTION),
    where("deliverableId", "==", deliverableId),
    orderBy("requestedAt", "desc")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    requestedAt: doc.data().requestedAt?.toDate().toISOString() || null,
    resolvedAt: doc.data().resolvedAt?.toDate().toISOString() || null,
  }));
};

export const markRevisionResolved = async (revisionId) => {
  await updateDoc(doc(db, COLLECTION, revisionId), {
    resolvedAt: serverTimestamp(),
  });
};