
import { db } from '../firebase/config';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';

const TASKS_COLLECTION = "tasks";

export const addTask = async (task) => {
  try {
    const docRef = await addDoc(collection(db, TASKS_COLLECTION), {
      title: task,
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding task: ", error);
  }
};

export const getTasks = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, TASKS_COLLECTION));
    const tasks = [];
    querySnapshot.forEach((doc) => {
      tasks.push({ id: doc.id, ...doc.data() });
    });
    return tasks;
  } catch (error) {
    console.error("Error fetching tasks: ", error);
  }
};

export const deleteTask = async (id) => {
  try {
    await deleteDoc(doc(db, TASKS_COLLECTION, id));
  } catch (error) {
    console.error("Error deleting task: ", error);
  }
};
