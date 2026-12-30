import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Fonts from "../../components/Basicos/Fonts";
// import { categorias } from "../../data/cardsData";
// import { clientes } from "../../data/clientes";
import UseClientesContext from "../../context/ClienteContext";
import Input from "../../components/Basicos/Input";
import { tipoDePan } from "../../data/cardsData";
// import UseAppoimnetContext from "../../context/AppoimentContext";
import UseOrderContext from "../../context/OrderContext";
import Buttons from "../../components/Basicos/Buttons";
import { toast } from "react-toastify";

const Servicios = () => {
  const navigate = useNavigate();
  const { ClientesState } = UseClientesContext();
  // const { dispatchAppoiments, AppoimentsState } = UseAppoimnetContext();
  const { OrdersState, dispatchOrders } = UseOrderContext();
  const [match, setMatch] = useState("");
  const [partialMatches, setPartialMatches] = useState({});
  const [items, setItems] = useState(tipoDePan);
  const [cliente, setCliente] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [formData, setFormData] = useState({
    Order: "",
  });
  const { Order } = formData;

  const clientes = ClientesState.items;
  // console.log(clientes);

  const Folio = OrdersState.folio;

  // console.log(OrdersState);

  const matchingClientes = clientes.filter((item) =>
    item.clienteName.toLowerCase().includes(cliente.toLowerCase()),
  );

  // console.log(matchingClientes);

  const handleItems = (id, newValue) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: +newValue } : item)),
    );
  };

  if (match) {
    items.map((item) => {
      item.title === "surtido" ? (item.price = match.price) : item.price;
      item.title === "telera" ? (item.price = match.price) : item.price;
      item.title === "bolillo" ? (item.price = match.price) : item.price;
      item.title === "concha mix" ? (item.price = match.price) : item.price;
    });
  }

  console.log(match);

  const handleOnSubmit = (e) => {
    e.preventDefault();
    if (!match) return toast.error("Favor de seleccionar el Cliente");
    const selectItems = items.filter((item) => item.qty > 0);
    if (selectItems.length < 1)
      return toast.error("Order debe de incluir un Articulo minimo...");

    dispatchOrders({
      type: "ADD_MYORDER",
      payload: {
        Order: { cliente: match, items: selectItems, fecha: selectedDate },
      },
    });
    console.log(Order);
    navigate("/menu/confirmar");
  };

  const handleCustomer = (item) => {
    setItems(tipoDePan);
    // console.log(item);
    setMatch(item);
    setCliente("");
  };

  const grandTotal = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );

  return (
    <div className="w-7/8 mb-24 md:w-4/8 lg:w-3/8 bg-white rounded-2xl shadow-md border border-gray-100 p-1">
      <form onSubmit={handleOnSubmit}>
        <div className="relative flex items-center">
          <svg
            className="w-5 h-5 text-gray-400 absolute left-3 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <Input
            className="w-full pl-10 pr-10 py-2.5 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            onChange={(e) => setCliente(e.target.value)}
            name="cliente"
            value={cliente.toLowerCase()}
            variant="text"
            autoComplete="off"
            placeholder="Search Clients"
            type="text"
          />
        </div>
        <div className="flex  justify-evenly items-center m-2">
          <Fonts color="primary" tamano="title">
            Online Order
          </Fonts>
          <span>Folio: {Folio}</span>
        </div>
        <div className="w-6/8 mb-3 mx-auto text-center">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Fecha
          </label>
          <input
            type="date"
            name="selectedDate"
            required
            min={new Date().toISOString().split("T")[0]}
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="rounded-lg border border-gray-300 px-10 py-2 ml-5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div className="flex flex-col">
          <div className=" px-3 pb-4">
            <ul>
              <li>
                <div className="flex  flex-col items-center min-h-4">
                  {matchingClientes.length <= 2 ? (
                    <>
                      {matchingClientes.map((item) => (
                        <div
                          key={item.id}
                          className="flex flex-row w-full items-center"
                        >
                          <div className="w-7/8 h-10 bg-secundary/50  rounded-md ">
                            <Fonts
                              color="white"
                              tamano="subtitle"
                              font="artifiko"
                            >
                              {item.clienteName}
                            </Fonts>
                          </div>
                          <div
                            onClick={() => handleCustomer(item)}
                            className="w-1/8 flex items-center justify-center bg-secundary/50 my-1 rounded-md "
                          >
                            <Buttons disabled={match} typeOF={false}>
                              OK
                            </Buttons>
                          </div>
                        </div>
                      ))}
                    </>
                  ) : match ? (
                    <div className="w-7/8 h-10 bg-secundary/50  rounded-md ">
                      <Fonts color="white" tamano="subtitle" font="artifiko">
                        {match.clienteName}
                      </Fonts>
                    </div>
                  ) : (
                    <div className="w-7/8 h-10 bg-secundary/50  rounded-md ">
                      <Fonts color="white" tamano="subtitle" font="artifiko">
                        No se encuentra un cliente todavia...
                      </Fonts>
                    </div>
                  )}
                </div>
                {match ? (
                  <ul className="*:even:bg-slate-100 mt-3">
                    {items.map((item) => {
                      const totalLine = item.price * item.qty;
                      return (
                        <li
                          key={item.id}
                          className="flex items-center justify-between h-10 cursor-pointer hover:border-1 hover:border-primary/20 "
                        >
                          <div className="mx-2 w-4/8">
                            <p>{item.title.toUpperCase()}</p>
                          </div>
                          <div className="text-right mr-2 w-1/8">
                            <p>{item.price.toFixed(2)}</p>
                          </div>

                          <div className="w-2/8 ">
                            <Input
                              onChange={(e) =>
                                handleItems(item.id, e.target.value)
                              }
                              min="0"
                              name={item.qty}
                              value={item.qty}
                              variant="text"
                              // required
                              placeholder={Number("0")}
                              type="number"
                            />
                          </div>
                          <div className="text-right w-1/8">
                            <p>{totalLine.toFixed(2)}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div className="w-7/8 h-10  rounded-md ">
                    <Fonts color="black" tamano="subtitle" font="artifiko">
                      Selecciona tu cliente ....
                    </Fonts>
                  </div>
                )}

                <div className="flex justify-between mt-4">
                  <span className="font-bold">Gran Total</span>
                  <span className="text-secundary font-bold">
                    {grandTotal.toFixed(2)}
                  </span>
                </div>
              </li>
            </ul>
            <div>
              <Buttons tamano="full" className="m-4">
                next
              </Buttons>
            </div>
            {/* ))} */}
          </div>
        </div>
      </form>
    </div>
  );
};

export default Servicios;
