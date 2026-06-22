import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

const COLLECTION = "versions";

export const uploadVersion = async ({ deliverableId, fileURL, fileName, versionNumber, note }) => {
  const docRef = await addDoc(collection(db, COLLECTION), {
    deliverableId,
    versionNumber,
    fileName: fileName || fileURL,
    fileURL,
    note: note || null,
    uploadedAt: serverTimestamp(),
  });

  return {
    id: docRef.id,
    deliverableId,
    versionNumber,
    fileName: fileName || fileURL,
    fileURL,
    note: note || null,
    uploadedAt: new Date().toISOString(),
  };
};

export const getVersions = async (deliverableId) => {
  const q = query(
    collection(db, COLLECTION),
    where("deliverableId", "==", deliverableId),
    orderBy("versionNumber", "desc")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    uploadedAt: doc.data().uploadedAt?.toDate().toISOString() || null,
  }));
};