import { useReducer } from "react";
import { CartContext } from "./cartContext";

function reducerFn(state, { type, data }) {
  switch (type) {
    case "ADD": {
      const existedProduct = state?.products?.find((p) => p.id === data.id);
      console.log(state, existedProduct, data);
      if (existedProduct) {
        existedProduct.count += 1;
        localStorage.setItem(
          "cart",
          JSON.stringify({
            products: state.products,
            totalPrice: state.totalPrice + data.price,
            count: state.count + 1,
          }),
        );
        return {
          products: [...state.products],
          totalPrice: state.totalPrice + data.price,
          count: state.count + 1,
        };
      }
      localStorage.setItem(
        "cart",
        JSON.stringify({
          products: [...state.products, { ...data, count: 1 }],
          totalPrice: state.totalPrice + data.price,
          count: state.count + 1,
        }),
      );
      return {
        products: [...state.products, { ...data, count: 1 }],
        totalPrice: state.totalPrice + data.price,
        count: state.count + 1,
      };
    }

    case "REMOVE": {
      const existedProduct = state.products.find((p) => p.id === data);
      if (existedProduct?.count >= 2) {
        existedProduct.count -= 1;
        localStorage.setItem(
          "cart",
          JSON.stringify({
            products: [...state.products],
            totalPrice: state.totalPrice - existedProduct.price,
            count: state.count - 1,
          }),
        );
        return {
          products: [
            ...state.products,
            // { ...existedProduct, count: existedProduct.count - 1 },
          ],
          totalPrice: state.totalPrice - existedProduct.price,
          count: state.count - 1,
        };
      }
      localStorage.setItem(
        "cart",
        JSON.stringify({
          products: state.products.filter((product) => product.id !== data),
          totalPrice: state.totalPrice - existedProduct.price,
          count: state.count - 1,
        }),
      );
      return {
        products: state.products.filter((product) => product.id !== data),
        totalPrice: state.totalPrice - existedProduct.price,
        count: state.count - 1,
      };
    }

    case "CLEAR": {
      localStorage.setItem(
        "cart",
        JSON.stringify({
          products: [],
          totalPrice: 0,
          count: 0,
        }),
      );
      return {
        products: [],
        totalPrice: 0,
        count: 0,
      };
    }

    default:
      return state;
  }
}

const CartContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    reducerFn,
    JSON.parse(localStorage.getItem("cart")) || {
      products: [],
      totalPrice: 0,
      count: 0,
    },
  );

  function addProductToCart(product) {
    dispatch({ type: "ADD", data: product });
  }

  function removeProductToCart(id) {
    dispatch({ type: "REMOVE", data: id });
  }

  function emptyCart() {
    dispatch({ type: "CLEAR" });
  }

  const contextValue = {
    cart: state,
    add: addProductToCart,
    remove: removeProductToCart,
    clear: emptyCart,
  };

  return (
    <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>
  );
};

export default CartContextProvider;

// import { useReducer } from "react";
// import { CartContext } from "./cartContext";

// // LocalStorage'dan ma'lumotni xavfsiz o'qish
// const initialCartState = JSON.parse(localStorage.getItem("cart")) || {
//   products: [],
//   totalPrice: 0,
//   count: 0,
// };

// // State o'zgarganda LocalStorage'ga saqlaydigan yordamchi funksiya
// const saveToLocalStorage = (data) => {
//   localStorage.setItem("cart", JSON.stringify(data));
//   return data;
// };

// function reducerFn(state, { type, data }) {
//   switch (type) {
//     case "ADD": {
//       const existedProduct = state.products.find((p) => p.id === data.id);

//       let updatedProducts;
//       if (existedProduct) {
//         // Mahsulot savatchada bo'lsa, count'ini 1 ga oshiramiz
//         updatedProducts = state.products.map((p) =>
//           p.id === data.id ? { ...p, count: p.count + 1 } : p
//         );
//       } else {
//         // Yangi mahsulot bo'lsa, count: 1 bilan qo'shamiz
//         updatedProducts = [...state.products, { ...data, count: 1 }];
//       }

//       const newState = {
//         products: updatedProducts,
//         totalPrice: Number((state.totalPrice + data.price).toFixed(2)),
//         count: state.count + 1,
//       };

//       return saveToLocalStorage(newState);
//     }

//     case "REMOVE": {
//       // data bu yerda id bo'lib kelyapti
//       const existedProduct = state.products.find((p) => p.id === data);
//       if (!existedProduct) return state;

//       let updatedProducts;
//       if (existedProduct.count > 1) {
//         updatedProducts = state.products.map((p) =>
//           p.id === data ? { ...p, count: p.count - 1 } : p
//         );
//       } else {
//         // count 1 bo'lsa, massivdan o'chirib tashlaymiz
//         updatedProducts = state.products.filter((p) => p.id !== data);
//       }

//       const newState = {
//         products: updatedProducts,
//         totalPrice: Number((state.totalPrice - existedProduct.price).toFixed(2)),
//         count: state.count - 1,
//       };

//       return saveToLocalStorage(newState);
//     }

//     case "CLEAR": {
//       const newState = {
//         products: [],
//         totalPrice: 0,
//         count: 0,
//       };

//       return saveToLocalStorage(newState);
//     }

//     default:
//       return state;
//   }
// }

// const CartContextProvider = ({ children }) => {
//   const [state, dispatch] = useReducer(reducerFn, initialCartState);

//   function addProductToCart(product) {
//     dispatch({ type: "ADD", data: product });
//   }

//   function removeProductFromCart(id) {
//     dispatch({ type: "REMOVE", data: id });
//   }

//   function emptyCart() {
//     dispatch({ type: "CLEAR" });
//   }

//   const contextValue = {
//     cart: state,
//     add: addProductToCart,
//     remove: removeProductFromCart,
//     clear: emptyCart,
//   };

//   return (
//     <CartContext.Provider value={contextValue}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export default CartContextProvider;
