import { createContext } from "react";
const ClienteContext = createContext(null);

export { ClienteContext };

import { useContext } from "react";

export default function UseClientesContext() {
  const context = useContext(ClienteContext);
  if (!context)
    throw new Error("useClienteContext must be used within a UserProvider");
  return context;
}
