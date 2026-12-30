const lastfolio = localStorage.getItem("lastfolio");
// console.log(lastfolio);

export const OrdersInitialState = {
  orders: [],
  myOrder: [],
  folio: 5600,
  isPending: true,
  error: null,
};

export const OrderReducer = (state, action) => {
  switch (action.type) {
    case "SET_ITEMS":
      // console.log(action);
      const lastFolio = Math.max(...action.payload.map((item) => item.Folio));
      return {
        ...state,
        orders: action.payload,
        folio: lastFolio ? lastFolio + 1 : 5600,
        isPending: false,
      };
    case "ADD_ORDER":
      console.log(action.payload);
      return {
        ...state,
        isPending: false,
        myOrder: [],
        error: null,
        orders: {
          // ...state.myOrder,
          items: action.payload.Order.items,
          cliente: action.payload.Order.cliente,
          folio: action.payload.Order.Folio,
          fecha: action.payload.fecha,
          status: "New",
        },
        // myOrder: [action.payload],
      };
    case "ADD_MYORDER":
      // console.log(action);
      return {
        ...state,
        myOrder: action.payload.Order,
      };
    case "ADD_FOLIO":
      console.log(state);
      return (
        localStorage.setItem("lastfolio", JSON.stringify(state.folio + 1)),
        {
          ...state,
          folio: state.folio + 1,
        }
      );

    case "ADD_FECHA":
      // console.log(action);
      return {
        ...state,
        myOrder: {
          ...state.myOrder,
          name: action.payload.name,
          telefono: action.payload.telefono,
          selectedDate: action.payload.selectedDate,
          selectedTime: action.payload.selectedTime,
          notes: action.payload.notes,
        },
      };

    // case "ADD_ORDER":
    //   console.log(action.payload.order);
    //   const order = action.payload.order;
    //   return {
    //     ...state,
    //     orders: order,
    //   };
    // return { ...state, orders: [...state.orders] };

    case "UPDATE_ITEM":
      // console.log(action);
      return {
        ...state,
        orders: state.orders.map((item) =>
          item.id === action.payload.id
            ? {
                ...item,
                PieceName: action.payload.formData.PieceName,
                price: action.payload.formData.price,
                year: action.payload.formData.year,
                details: action.payload.formData.details,
              }
            : item,
        ),
      };
    case "DELETE_ITEM":
      return {
        ...state,
        orders: state.orders.filter((item) => item.id !== action.payload),
      };

    default:
      return state;
  }
};
