import { createContext } from "react";
const AppoimentContext = createContext(null);

export { AppoimentContext };

import { useContext } from "react";

export default function UseAppoimentsContext() {
  const context = useContext(AppoimentContext);
  if (!context)
    throw new Error("useAppomentContext must be used within a UserProvider");
  return context;
}
