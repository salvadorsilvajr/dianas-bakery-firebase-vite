import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Fonts from "../../components/Basicos/Fonts";
import UseOrderContext from "../../context/OrderContext";
import Buttons from "../../components/Basicos/Buttons";
import { Orders } from "../../hooks/UseOrders";
import DianasOrder from "../../printer/DianasOrder";
import ReportTailwind from "../../printer/ReportTailwind";
// import { tipoDePan } from "../../data/cardsData";
import { toast } from "react-toastify";
import logo from "../../assets/dianasLogo.jpg";

const Confirmar = () => {
  const navigate = useNavigate();
  const { handleAdd, isPending } = Orders();
  const { OrdersState, dispatchOrders } = UseOrderContext();
  const [items, setItems] = useState(
    OrdersState.myOrder ? OrdersState.myOrder.items : null,
  );
  const [cliente, setCliente] = useState(
    OrdersState.myOrder ? OrdersState.myOrder.cliente : [],
  );
  const [fecha, setFecha] = useState(
    OrdersState.myOrder ? OrdersState.myOrder.fecha : "",
  );

  const Folio = OrdersState.folio;

  let grandTotal = 0;
  if (items) {
    grandTotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  // console.log(cliente);
  const formattedDate = new Date(fecha).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  // console.log(formattedDate);

  useEffect(() => {
    if (!items) {
      toast.error("favor de llenar la Order antes de Confirmar", {
        position: "top-center",
        toastId: "save-success",
      });
      navigate("/menu/");
    }
  }, [items]);

  const forma = { cliente, items, Folio, fecha };
  console.log(forma);

  const handleOnSubmit = (e) => {
    e.preventDefault();
    handleAdd(forma, "dianasOrders");
    dispatchOrders({
      type: "ADD_ORDER",
      payload: {
        Order: { cliente, items, Folio, fecha },
      },
    });
    dispatchOrders({
      type: "ADD_FOLIO",
    });
    navigate("/menu/");
  };

  return (
    <>
      {isPending ? (
        <p>is Loading... </p>
      ) : (
        <div className="w-7/8 mb-24 md:w-4/8 lg:w-3/8 bg-white rounded-2xl shadow-md border border-gray-100 p-1">
          <form onSubmit={handleOnSubmit}>
            <div className="flex  justify-evenly items-center m-2">
              <Fonts color="primary" tamano="title">
                Online Order
              </Fonts>
              <span>Folio: {Folio}</span>
            </div>
            <div className="text-center">
              <span>{formattedDate}</span>
            </div>
            <div className="flex flex-col">
              <div className=" px-3 pb-4">
                {items && (
                  <ul>
                    <li>
                      <div className="flex flex-row items-center min-h-6 mb-4">
                        <div className="w-8/8 h-10 bg-secundary/50  rounded-md ">
                          <Fonts
                            color="white"
                            tamano="subtitle"
                            font="artifiko"
                          >
                            {cliente ? cliente.clienteName : ""}
                          </Fonts>
                        </div>
                      </div>
                      <ul className="*:even:bg-slate-100">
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
                              <div className="text-right w-1/8">
                                <p>{item.price.toFixed(2)}</p>
                              </div>
                              <div className="text-right w-1/8">
                                <p>{item.qty}</p>
                              </div>

                              <div className="text-right w-1/8">
                                <p>{totalLine.toFixed(2)}</p>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="flex justify-between mt-4">
                        <span className="font-bold">Gran Total</span>
                        <span className="text-secundary text-right font-bold">
                          {grandTotal.toFixed(2)}
                        </span>
                      </div>
                    </li>
                  </ul>
                )}

                <ReportTailwind forma={forma} />
                {/* <div onClick={() => DianasOrder(forma, logo)}>
                  <Buttons
                    typeOF={false}
                    estilo="outline"
                    tamano="large"
                    className="m-4"
                  >
                    imprimir
                  </Buttons>
                </div> */}
                <div>
                  <Buttons tamano="full" className="m-4">
                    Confirmar
                  </Buttons>
                </div>
                {/* ))} */}
              </div>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default Confirmar;
