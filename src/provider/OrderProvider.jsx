import { useReducer, useEffect, useState } from "react";
import { OrderContext } from "../context/OrderContext";
import { OrderReducer, OrdersInitialState } from "../reducer/OrderReducer";
import { collection, onSnapshot, db, query } from "../firebase/config";
import { toast } from "react-toastify";

export default function MyProvider({ children }) {
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);

  const [OrdersState, dispatchOrders] = useReducer(
    OrderReducer,
    OrdersInitialState,
  );
  // console.log(OrdersState);

  useEffect(() => {
    setIsPending(true);
    let ref = query(collection(db, "dianasOrders"));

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
        dispatchOrders({ type: "SET_ITEMS", payload: results });
      },
      (err) => {
        toast.error(`"Error .."+${err.message} `);
        console.log(error);
        if (!isCancelled) {
          setError(err);
          setIsPending(false);
        }
      },
    );

    // unsubscribe on unmount
    return () => unsubscribe();
  }, []);

  const value = { OrdersState, dispatchOrders };
  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}
