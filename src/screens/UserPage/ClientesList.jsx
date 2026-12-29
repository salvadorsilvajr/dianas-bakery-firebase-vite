import { useState } from "react";
import UseClientesContext from "../../context/ClienteContext";
import { Clientes } from "../../hooks/UseClientes";
import Fonts from "../../components/Basicos/Fonts";
import { MdOutlineDeleteForever } from "react-icons/md";
import { Link, Outlet, useNavigate } from "react-router-dom";
// import { clientes } from "../../data/clientes";
import { TbUsersPlus } from "react-icons/tb";

// console.log(clientes);

const ClientesList = () => {
  const { ClientesState } = UseClientesContext();
  const { handleUpdate, handleDelete, isPending } = Clientes();

  const clientes = ClientesState.items;

  const deleteItem = (item) => {
    handleDelete(item.id, "dianasClientes");
  };

  return (
    <>
      <div className="mt-4  flex flex-row items-center font-Artifika text-secundary font-bold">
        <span className="mr-16">Lista de Clientes </span>
        <Link
          to="/userPage/createCliente"
          className=" hover:bg-primary/10 rounded-lg"
        >
          <div>
            <div className="md:w-8   flex justify-center items-center ">
              <TbUsersPlus size="1.6rem " />
            </div>
            <div className="md:w-8 lg:w-10 flex text-center justify-center hidden md:block ">
              <Fonts tamano="texto">Agregar</Fonts>
            </div>
          </div>
        </Link>
      </div>
      <div className="flex min-h-full w-full lg:w-7/8 flex-col justify-center mb-34 lg:px-6 lg:py-8 md:py-0">
        {isPending ? (
          <div>Loading..... </div>
        ) : (
          <>
            <div className="flex flex-col w-full">
              {clientes.length === 0 && (
                <p className="text-center text-primary font-bold">
                  Favor de Agregar Clientes
                </p>
              )}
              <div
                // key={item.id}
                className="flex flex-wrap border mb-2 rounded-lg border-gray-300 lg:justify-center md:items-center min-h-4"
              >
                <div className="flex flex-row w-full lg:w-1/2 justify-evenly mb-2 items-center lg:justify-end">
                  <div className="w-50 font-bold  md:flex justify-center items-center">
                    Nombre
                  </div>

                  <div className="w-74 font-bold">"Direccion"</div>
                </div>

                <div className="flex flex-row w-full lg:w-1/2 justify-evenly items-center lg:justify-start">
                  <div className="w-25 font-bold">Telefono 1</div>
                  <div className="w-25 font-bold">Telefono 2</div>
                  <Fonts className="mx-2 " tamano="subtitle">
                    Precio
                  </Fonts>

                  {/* <div className="lg:min-w-10 lg:m-6 cursor-pointer">
                      <MdOutlineDeleteForever
                        onClick={() => deleteItem(item)}
                        size={30}
                        color="red"
                      />
                    </div> */}
                </div>
              </div>
              {clientes
                .toSorted((a, b) =>
                  (a.clienteName ?? "").localeCompare(b.clienteName ?? ""),
                )
                .map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap border mb-2 rounded-lg border-gray-300 lg:justify-center md:items-center min-h-2"
                  >
                    <div className="flex flex-row w-full lg:w-1/2 justify-evenly mb-2 items-center lg:justify-end">
                      <div className="w-50   md:flex justify-center items-center">
                        {item.clienteName}
                      </div>

                      <div className="w-74">
                        {item.address
                          ? item.address
                          : "No direccion registrada"}
                      </div>
                    </div>

                    <div className="flex flex-row w-full lg:w-1/2 justify-evenly items-center lg:justify-start">
                      <div className="w-25">{item.phone1}</div>
                      <div className="w-25">{item.phone2}</div>
                      <Fonts className="mx-2" tamano="subtitle">
                        ${item.price.toFixed(2)}
                      </Fonts>

                      <div className="lg:min-w-10 lg:m-2 cursor-pointer">
                        <MdOutlineDeleteForever
                          onClick={() => deleteItem(item)}
                          size={30}
                          color="red"
                        />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
            <div>
              <Outlet />
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default ClientesList;
