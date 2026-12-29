import { useState, useRef, useEffect } from "react";
import UseClientesContext from "../context/ClienteContext";
import UseMyUserContext from "../context/UserContext";
import Input from "../components/Basicos/Input";
import Fonts from "../components/Basicos/Fonts";
import Imagenes from "../components/Basicos/Imagenes";
import Select from "../components/Basicos/Select";
import Buttons from "../components/Basicos/Buttons";
import Textarea from "../components/Basicos/Textarea";
import addImage from "../assets/addImage.png";
import { Categories } from "../data/dropdownOptios";
import { v4 as uuidv4 } from "uuid";
import useUploadImage from "../hooks/useUploadImage";
import { toast } from "react-toastify";
import { Clientes } from "../hooks/UseClientes";
import { useNavigate } from "react-router-dom";
// import Msg from "../components/Basicos/Msg";

const CreateCliente = () => {
  const navigate = useNavigate();
  const { ClientesState } = UseClientesContext();
  const { userState } = UseMyUserContext();
  const user = userState.dataUser;
  const { handleAdd, isPending } = Clientes();
  // const [progress, setProgress] = useState(0);
  // const [file, setFile] = useState(null);
  // const [fileName, setFileName] = useState("");
  // const [preview, setPreview] = useState("");
  // const [ImgOr, setPicOr] = useState("");

  // console.log("Products State:", ProductsState);
  // console.log("User State: ", userState);
  // const myPic = useRef();

  // useEffect(() => {
  //   if (error) {
  //     const timer = setTimeout(() => {
  //       navigate("/");
  //     }, 3000);

  //     return () => clearTimeout(timer);
  //   }
  // }, [error, navigate]);

  // form field values
  const [formData, setFormData] = useState({
    clienteName: "",
    address: "",
    phone1: "",
    phone2: "",
    price: 1.2,
    createdBy: {
      displayName: user.displayName,
      photoURL: user.photoURL,
      id: user.id,
    },
  });

  console.log(formData);

  const { clienteName, address, phone1, phone2, price } = formData;

  const onChange = (e) => {
    const { name, value } = e.target;
    let cleanPhone = e.target.value.length;

    console.log(name, value);
    if (name === "phone1" || name === "phone2") {
      e.target.value.replaceAll("-", "");
      cleanPhone = e.target.value.replace(/\D/g, "");

      setFormData((prev) => ({
        ...prev,
        [name]: cleanPhone,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
    if (name === "price") {
      setFormData((prev) => ({
        ...prev,
        [name]: parseFloat(value),
      }));
    }
  };

  const handleOnSubmit = (e) => {
    // setFormData((prev) => ({
    //   ...prev,
    //   ["price"]: Number(formData.price),
    // }));
    e.preventDefault();
    // console.log(formData);
    handleAdd(formData, "dianasClientes");
    navigate(-1);
  };

  // console.log(formData);

  return (
    <section className="min-h-[40%] w-dvw lg:w-2/4">
      {isPending ? (
        <div>Loading....</div>
      ) : (
        <div className="flex min-h-full flex-col justify-center px-6 py-8 md:py-0">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <Fonts tamano="title" color="primary" className="my-6">
              Agregar Cliente Nuevo
            </Fonts>
          </div>
          {/* {error && <Msg type="error" msg={error.message} />} */}
          <div className="mt-10 sm:mx-auto sm:w-full md:w-120">
            <form onSubmit={handleOnSubmit}>
              {/* *****************  Linea *********************** */}
              <Input
                onChange={onChange}
                labelname="Nombre del cliente"
                name="clienteName"
                value={clienteName.toLocaleLowerCase()}
                variant="text"
                required
                placeholder="Nombre del cliente"
                type="text"
              />
              {/* *****************  Linea *********************** */}
              <Input
                onChange={onChange}
                labelname="Direccion"
                name="address"
                value={address}
                variant="text"
                // required
                placeholder="Direccion"
                type="text"
              />
              {/* *********** line of Form ******** */}
              <div className="flex flex-row justify-evenly">
                <div className="flex items-center text-center w-50">
                  <Input
                    onChange={onChange}
                    labelname="telefono"
                    name="phone1"
                    value={phone1}
                    maxLength={10}
                    variant="text"
                    required
                    placeholder="telefono"
                    type="text"
                  />
                </div>
                <div className="flex items-center text-center w-50">
                  <Input
                    onChange={onChange}
                    labelname="telefono 2"
                    name="phone2"
                    value={phone2}
                    maxLength={10}
                    variant="text"
                    placeholder="telefono 2"
                    type="text"
                  />
                </div>
              </div>

              {/* *****************  Linea *********************** */}
              <div className="flex items-center text-center w-26">
                <Input
                  onChange={onChange}
                  labelname="precio"
                  name="price"
                  value={price}
                  variant="text"
                  placeholder="precio"
                  type="number"
                />
              </div>

              <div>
                <Buttons
                  name="Add new Piece to Gallery"
                  estilo="withEffect"
                  tamano=""
                  type="submit"
                ></Buttons>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default CreateCliente;
