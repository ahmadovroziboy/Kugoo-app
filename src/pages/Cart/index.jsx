{// import { Link } from "react-router";
// import EmptyBox from "../../assets/box.png";
// import { useContext } from "react";
// import { CartContext } from "../../context/cartContext";

// const Cart = () => {
//   const { cart, remove, add, clear } = useContext(CartContext);
//   return (
//     <div className="container ">
//       <h1 className="text-3xl font-semibold mb-10">Моя корзина</h1>
//       {cart.products.length === 0 ? (
//         <div className="bg-[#f4f7fb] rounded-xl flex flex-col  justify-between items-center py-11 mb-5">
//           <img src={EmptyBox} alt="Empty Box Icon" className="w-[100px]" />
//           <p className="text-2xl font-semibold">Ваша корзина пуста</p>
//           <p className="mb-5">Добавьте в нее товары из каталога</p>
//           <Link
//             to={"/"}
//             className="mt-2 px-4 py-2 bg-[#6f73ee] rounded-sm text-white"
//           >
//             Go to products page
//           </Link>
//         </div>
//       ) : (
//         <div className="flex-col md:flex gap-6 mt-5">
//           <div className="w-full">
//             {cart.products.map((product) => (
//               <div
//                 key={product.id}
//                 className="flex items-center justify-between mb-3  rounded-2xl items"
//               >
//                 <div className="w-1/5 border border-blue-700 rounded-2xl">
//                   <img
//                     src={product.images[0]}
//                     className="bg-white rounded-2xl  border-blue-950 border"
//                   />{" "}
//                 </div>

//                 <p className="md:text-2xl font-medium ">{product.title}</p>

//                 <div className="flex items-center bg-blue-950 rounded-xl ">
//                   <button
//                     className="p-4 text-white"
//                     onClick={() => remove(product.id)}
//                   >
//                     -
//                   </button>
//                   <span className="text-xl  p-4 text-white">
//                     {" "}
//                     {product.count}
//                   </span>
//                   <button
//                     className="text-white p-4"
//                     onClick={() => add(product)}
//                   >
//                     +
//                   </button>
//                 </div>

//                 <p>${product.price * product.count}</p>
//               </div>
//             ))}

//             <button
//               onClick={() => clear()}
//               className="py-3 px-5 bg-[#6F73ee] text-white rounded-xl"
//             >
//               Clear all!
//             </button>
//           </div>

//           <div className="md:w-1/3 bg-[#f4f7fb] px-6 py-5 rounded-xl flex flex-col gap-4">
//             <p className="text-2xl font-medium">Total : ${cart.totalPrice}</p>
//             <input
//               className="px-2 py-1.5 bg-gray-200 rounded-sm"
//               type="text"
//               placeholder="Name"
//             />
//             <input
//               className="px-2 py-1.5 bg-gray-200 rounded-sm"
//               type="text"
//               placeholder="Phone number"
//             />
//             <button className="bg-[#6F73ee] text-white py-2 rounded-xl font-medium px-4">Create order!</button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Cart;
}
import { Link } from "react-router";
import EmptyBox from "../../assets/box.png";
import { useContext, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CartContext } from "../../context/cartContext";

const Cart = () => {
  const { cart, remove, add, clear } = useContext(CartContext);

  // 1. useRef via input handling
  const nameRef = useRef();
  const phoneRef = useRef();

  // States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState("");
  const [customerInfo, setCustomerInfo] = useState({ name: "", phone: "" });

  // Handle Order creation
  const handleCreateOrder = () => {
    const name = nameRef.current?.value.trim();
    const phone = phoneRef.current?.value.trim();

    if (!name || !phone) {
      setError("Please enter both your name and phone number!");
      return;
    }

    setError("");
    setCustomerInfo({ name, phone });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    clear(); // Clear cart after closing modal
  };

  return (
    <div className="container py-6">
      <h1 className="text-2xl sm:text-3xl font-semibold mb-6">My Cart</h1>

      {cart.products.length === 0 ? (
        <div className="bg-[#f4f7fb] rounded-xl flex flex-col items-center py-11 px-4 text-center mb-5">
          <img src={EmptyBox} alt="Empty Box Icon" className="w-[100px] mb-4" />
          <p className="text-xl sm:text-2xl font-semibold">Your cart is empty</p>
          <p className="mb-5 text-gray-600">Add products from the catalog</p>
          <Link
            to={"/"}
            className="px-5 py-2.5 bg-[#6f73ee] rounded-md text-white font-medium hover:opacity-90 transition"
          >
            Go to products page
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6 mt-5 items-start">
          {/* Products List */}
          <div className="w-full lg:w-2/3">
            {cart.products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 mb-4 border border-gray-100 rounded-2xl bg-white shadow-sm"
              >
                {/* Image & Title */}
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div className="w-20 h-20 shrink-0 border border-gray-200 rounded-xl overflow-hidden bg-white flex items-center justify-center p-1">
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-base sm:text-lg font-medium text-gray-800 line-clamp-2">
                    {product.title}
                  </p>
                </div>

                {/* Counter & Price */}
                <div className="flex items-center justify-between w-full sm:w-auto gap-6 border-t sm:border-t-0 pt-3 sm:pt-0">
                  <div className="flex items-center bg-[#6F73ee] rounded-xl overflow-hidden text-white">
                    <button
                      className="px-3 py-1.5 font-bold hover:bg-[#5b5fd1] transition cursor-pointer"
                      onClick={() => remove(product.id)}
                    >
                      -
                    </button>
                    <span className="text-base font-semibold px-3 py-1.5">
                      {product.count}
                    </span>
                    <button
                      className="px-3 py-1.5 font-bold hover:bg-[#5b5fd1] transition cursor-pointer"
                      onClick={() => add(product)}
                    >
                      +
                    </button>
                  </div>

                  <p className="text-lg font-bold text-gray-900 min-w-[70px] text-right">
                    ${product.price * product.count}
                  </p>
                </div>
              </div>
            ))}

            <button
              onClick={() => clear()}
              className="mt-2 py-2.5 px-5 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium transition cursor-pointer"
            >
              Clear all!
            </button>
          </div>

          {/* Checkout Block */}
          <div className="w-full lg:w-1/3 bg-[#f4f7fb] p-6 rounded-2xl flex flex-col gap-4 sticky top-4 border border-gray-100">
            <p className="text-2xl font-bold text-gray-800">
              Total : ${cart.totalPrice}
            </p>

            {/* Validation Error Message */}
            {error && (
              <p className="text-xs font-semibold text-red-500 bg-red-50 p-2.5 rounded-lg border border-red-200">
                ⚠️ {error}
              </p>
            )}

            <input
              ref={nameRef}
              className="px-4 py-2.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-[#6F73ee] transition text-sm text-gray-800"
              type="text"
              placeholder="Name"
            />
            <input
              ref={phoneRef}
              className="px-4 py-2.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-[#6F73ee] transition text-sm text-gray-800"
              type="text"
              placeholder="Phone number"
            />
            <button
              onClick={handleCreateOrder}
              className="bg-[#6F73ee] hover:bg-[#5b5fd1] text-white py-3 rounded-xl font-semibold transition cursor-pointer shadow-sm active:scale-[0.98]"
            >
              Create order!
            </button>
          </div>
        </div>
      )}

      {/* Humor Portfolio Modal (English) */}
      {isModalOpen &&
        createPortal(
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-gray-100 relative flex flex-col gap-5 text-center">
              
              {/* Header Icon */}
              <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center text-3xl mx-auto border border-amber-100">
                🎉
              </div>

              {/* Title */}
              <div className="flex flex-col gap-1">
                <h3 className="text-2xl font-extrabold text-gray-900">
                  Order Placed Successfully! 😁
                </h3>
                <p className="text-xs font-semibold text-[#6F73EE]">
                  (Just kidding, don't get too excited!)
                </p>
              </div>

              <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-gray-100 text-left flex flex-col gap-3 text-gray-600 text-sm leading-relaxed">
                <p>
                  Dear <strong>{customerInfo.name}</strong>, this is <strong>not</strong> an actual store, and these products aren't real either 😁!
                </p>
                <p>
                  This website is purely a non-commercial <strong>portfolio project</strong> built by <strong>Ahmadov Ro'ziboy</strong> for web development practice. No packages will be delivered to your doorstep 😁!
                </p>
                <div className="pt-2 border-t border-gray-200 text-xs text-gray-500 flex justify-between items-center">
                  <span>Entered phone:</span>
                  <span className="font-semibold text-gray-800">{customerInfo.phone}</span>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="w-full py-3 bg-[#6F73EE] hover:bg-[#5b5fd1] text-white font-semibold rounded-xl transition cursor-pointer text-sm shadow-sm active:scale-[0.98]"
              >
                Got it, thanks!
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default Cart;