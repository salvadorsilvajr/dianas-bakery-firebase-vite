import { useReducer, useEffect, useState } from "react";
import { UserContext } from "../context/UserContext";
import { UserReducer, UserInitialState } from "../reducer/userReducer";
import { onAuthStateChanged, auth } from "../firebase/config";
import { collection, onSnapshot, db, query } from "../firebase/config";

export default function MyProvider({ children }) {
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);
  const [userState, dispatchUser] = useReducer(UserReducer, UserInitialState);

  useEffect(() => {
    setIsPending(true);
    const unsub = onAuthStateChanged(auth, (user) => {
      const uid = user ? user.uid : null;
      dispatchUser({ type: "AUTH_IS_READY", payload: user });
      unsub();
      // setIsPending(true);
      let ref = query(collection(db, "dianasUser"));

      const unsubscribe = onSnapshot(
        ref,
        (snapshot) => {
          let results = [];
          snapshot.docs.forEach((doc) => {
            results.push({ ...doc.data(), id: doc.id });
          });
          const data = results.find((a) => (a.id = uid));
          setError(null);
          setIsPending(false);
          dispatchUser({ type: "SET_DATA_USER", payload: data });
        },
        (err) => {
          toast.error(`"Error .."+${err.message} `);
          console.log(err.message);
        },
      );

      // unsubscribe on unmount
      return () => unsubscribe();
    });
  }, []);

  const value = { userState, dispatchUser, error, isPending };
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
