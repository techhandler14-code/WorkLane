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
  deleteDoc,
} from "firebase/firestore";
import { db } from "./firebase";

const COLLECTION = "projects";

export const createProject = async ({ name, clientName, freelancerId }) => {
  const docRef = await addDoc(collection(db, COLLECTION), {
    name,
    clientName,
    freelancerId,
    status: "active",
    deliverableCount: 0,
    createdAt: serverTimestamp(),
  });

  return {
    id: docRef.id,
    name,
    clientName,
    freelancerId,
    status: "active",
    deliverableCount: 0,
    createdAt: new Date().toISOString(),
  };
};

export const getProjects = async (freelancerId) => {
  const q = query(
    collection(db, COLLECTION),
    where("freelancerId", "==", freelancerId),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate().toISOString() || null,
  }));
};

export const updateProjectStatus = async (projectId, status) => {
  await updateDoc(doc(db, COLLECTION, projectId), { status });
};

export const deleteProject = async (projectId) => {
  await deleteDoc(doc(db, COLLECTION, projectId));
};