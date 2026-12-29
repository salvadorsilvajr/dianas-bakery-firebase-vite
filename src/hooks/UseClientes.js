import {
  db,
  Timestamp,
  addDoc,
  updateDoc,
  collection,
  doc,
  deleteDoc,
  ref,
  storage,
  // auth,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
} from "../firebase/config";
import { useEffect, useState } from "react";
import UseClientesContext from "../context/ClienteContext";
import { toast } from "react-toastify";

export const Clientes = () => {
  const [isCancelled, setIsCancelled] = useState(false);
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);

  const { dispatchClientes } = UseClientesContext();

  // *******************  Create   ***********************************
  const handleAdd = async (formData, collName) => {
    setError(null);
    setIsPending(true);

    const createdAt = Timestamp.fromDate(new Date());
    const clienteData = {
      ...formData,
      createdAt,
    };

    try {
      const projectdocRef = await addDoc(collection(db, collName), clienteData);

      await updateDoc(doc(db, collName, projectdocRef.id), {
        id: projectdocRef.id,
      });

      if (!isCancelled) {
        setIsPending(false);
        setError(null);
      }

      // Dispacht to useReducer
      dispatchClientes({ type: "ADD_ITEM" });
    } catch (err) {
      // console.log(err.message);
      toast.error(`"Error .."+${err.message} `);
      if (!isCancelled) {
        setError(err);
        setIsPending(false);
      }
    }
  };

  // **************************  Update ********************************

  const handleUpdate = async (id, formData, collName) => {
    setError(null);
    setIsPending(true);

    try {
      const docRef = doc(db, collName, id);
      await updateDoc(docRef, formData);

      if (!isCancelled) {
        setIsPending(false);
        setError(null);
      }
      dispatchClientes({ type: "UPDATE_ITEM", payload: { id, formData } });
      // dispatchClientes({ type: "SET_ITEMS", payload: { id, newFormData } });
    } catch (err) {
      toast.error(`"Error .."+${err.message} `);
      if (!isCancelled) {
        setError(err);
        setIsPending(false);
      }
    }
  };

  //  **************************  Delete ******************************

  const handleDelete = async (id, collName) => {
    const docRef = doc(db, collName, id);
    await deleteDoc(docRef);
    dispatchClientes({ type: "DELETE_ITEM", payload: id });
    toast.success("Piece delete it Successfully....");
  };

  useEffect(() => {
    setIsCancelled(false);
    return () => setIsCancelled(true);
  }, []);

  return { handleAdd, handleUpdate, handleDelete, isPending, error };
};
