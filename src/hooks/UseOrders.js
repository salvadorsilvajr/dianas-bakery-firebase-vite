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
import UseOrderContext from "../context/OrderContext";
import { toast } from "react-toastify";

export const Orders = () => {
  const [isCancelled, setIsCancelled] = useState(false);
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);

  const { dispatchOrders } = UseOrderContext();

  // *******************  Create   ***********************************
  const handleAdd = async (formData, collName) => {
    setError(null);
    setIsPending(true);
    console.log(formData);

    const createdAt = Timestamp.fromDate(new Date());
    const OrderData = {
      ...formData,
      createdAt,
    };
    console.log(OrderData);

    try {
      const docRef = await addDoc(collection(db, collName), OrderData);

      await updateDoc(doc(db, collName, docRef.id), {
        id: docRef.id,
      });

      if (!isCancelled) {
        setIsPending(false);
        setError(null);
      }

      // Dispacht to useReducer
      dispatchOrders({ type: "ADD_ITEM" });
    } catch (err) {
      // console.log(err.message);
      toast.error(`"Error when add Order.."+${err.message} `);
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
      dispatchOrders({ type: "UPDATE_ITEM", payload: { id, formData } });
      // dispatchOrders({ type: "SET_ITEMS", payload: { id, newFormData } });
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
    dispatchOrders({ type: "DELETE_ITEM", payload: id });
    toast.success("Piece delete it Successfully....");
  };

  useEffect(() => {
    setIsCancelled(false);
    return () => setIsCancelled(true);
  }, []);

  return { handleAdd, handleUpdate, handleDelete, isPending };
};
