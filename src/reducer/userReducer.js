export const UserInitialState = {
  dataUser: null,
  authIsReady: false,
  isPending: true,
  errors: {},
};

export const UserReducer = (state, action) => {
  switch (action.type) {
    case "AUTH_IS_READY":
      return {
        ...state,
        user: action.payload,
        authIsReady: true,
        isPending: false,
      };
    case "SET_DATA_USER":
      return {
        ...state,
        dataUser: action.payload,
        authIsReady: true,
        isPending: false,
      };
    case "LOGIN":
      return (
        state,
        {
          ...state,
          user: action.payload.user,
          dataUser: action.payload.data,
          isPending: false,
          authIsReady: true,
        }
      );

    case "UPDATE":
      // console.log(action);
      return (
        state,
        {
          ...state,
          dataUser: action.payload.formData,
          isPending: false,
        }
      );
    case "LOGOUT":
      return {
        ...state,
        user: null,
        authIsReady: false,
        isPending: true,
        dataUser: null,
      };
    default:
      return state;
  }
};
