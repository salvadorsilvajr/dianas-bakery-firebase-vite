import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import UserProvider from "./provider/UserProvider";
import ProductProvider from "./provider/ProductProvider.jsx";
import AppoimentProvider from "./provider/AppoimentProvider.jsx";
import OrderProvider from "./provider/OrderProvider.jsx";
import ClienteProvider from "./provider/ClienteProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider>
        <ProductProvider>
          <AppoimentProvider>
            <OrderProvider>
              <ClienteProvider>
                <App />
              </ClienteProvider>
            </OrderProvider>
          </AppoimentProvider>
        </ProductProvider>
      </UserProvider>
    </BrowserRouter>
  </StrictMode>,
);

// tuilo
// auth token 2f6368ef49ef86b6cbde546290d89998
// sid  ACe0702ae659f44dbf9259420fcfff956a

// sid SK66f389929645441aa14ab678b70883b9
// client secret  KZgjKNbDRpTPjsJ21HfOZey02kr65K3D
