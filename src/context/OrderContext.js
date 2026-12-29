import { createContext } from "react";
const OrderContext = createContext(null);

export { OrderContext };

import { useContext } from "react";

export default function UseOrderContext() {
  const context = useContext(OrderContext);
  if (!context)
    throw new Error("useOrderContext must be used within a UserProvider");
  return context;
}
