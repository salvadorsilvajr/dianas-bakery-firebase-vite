import { useReducer, useEffect, useState } from "react";
import { ClienteContext } from "../context/ClienteContext";
import {
  ClienteReducer,
  ClientesInitialState,
} from "../reducer/ClienteReducer";
import { collection, onSnapshot, db, query } from "../firebase/config";
import { toast } from "react-toastify";

export default function MyProvider({ children }) {
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);

  const [ClientesState, dispatchClientes] = useReducer(
    ClienteReducer,
    ClientesInitialState,
  );

  useEffect(() => {
    setIsPending(true);
    let ref = query(collection(db, "dianasClientes"));

    const unsubscribe = onSnapshot(
      ref,
      (snapshot) => {
        let results = [];
        snapshot.docs.forEach((doc) => {
          // console.log(doc.id);
          results.push({ ...doc.data(), id: doc.id });
        });

        // update state
        setError(null);
        setIsPending(false);
        dispatchClientes({ type: "SET_ITEMS", payload: results });
      },
      (err) => {
        toast.error(`"Error .."+${err.message} `);
        console.log(err.message);
        // if (!isCancelled) {
        //   setError(err);
        //   setIsPending(false);
        // }
      },
    );

    // unsubscribe on unmount
    return () => unsubscribe();
  }, []);

  const value = { ClientesState, dispatchClientes, isPending, error };
  return (
    <ClienteContext.Provider value={value}>{children}</ClienteContext.Provider>
  );
}
