import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import { axiosInstance } from "../../utils/axiosInstance";
import { CartContext } from "../../context/cartContext";
 import { ToastContainer, toast } from 'react-toastify';
const ProductInner = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { add } = useContext(CartContext);

  async function getProduct() {
    const res = await axiosInstance(`/products/${id}`);
    setProduct(res.data);
  }
  useEffect(() => {
    getProduct();
  }, []);

  return (
    product && (
      <div className="container flex flex-col md:flex-row gap-8 items-start my-8 sm:my-12">
        {/* Rasm qismi */}
        <div className="w-full md:w-1/2 lg:w-5/12 bg-[#F4F7FB] rounded-2xl p-6 flex items-center justify-center border border-gray-100 min-h-[350px] sm:min-h-[420px]">
          <img
            src={product.images[0]}
            alt={product.title}
            className="max-h-[380px] w-auto object-contain drop-shadow-md hover:scale-105 transition duration-300"
          />
        </div>

        {/* Ma'lumotlar qismi */}
        <div className="w-full md:w-1/2 lg:w-7/12 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="font-bold text-2xl sm:text-3xl lg:text-4xl text-gray-900 leading-snug">
              {product.title}
            </h1>

            {/* Badge / Statuslar */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="font-semibold bg-amber-50 text-amber-600 border border-amber-200 rounded-lg px-3 py-1 text-xs sm:text-sm">
                ★ {product.rating}
              </span>
              <span className="font-semibold bg-indigo-50 text-[#6F73EE] border border-indigo-100 rounded-lg px-3 py-1 text-xs sm:text-sm capitalize">
                {product.category}
              </span>
              <span className="font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-lg px-3 py-1 text-xs sm:text-sm">
                Stock: {product.stock}
              </span>
              {product.returnPolicy && (
                <span className="font-semibold bg-gray-100 text-gray-600 border border-gray-200 rounded-lg px-3 py-1 text-xs sm:text-sm">
                  {product.returnPolicy}
                </span>
              )}
            </div>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed pt-2">
              {product.description}
            </p>

            {/* Narxlar */}
            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-3xl sm:text-4xl font-bold text-gray-900">
                ${product.price}
              </span>
              {product.discountPercentage && (
                <span className="text-lg text-gray-400 line-through font-medium">
                  $
                  {Math.round(
                    product.price / (1 - product.discountPercentage / 100),
                  )}
                </span>
              )}
            </div>
          </div>

          {/* Savatga qo'shish tugmasi */}
          <button
            onClick={() => {
              add(product);
              toast("Added!");
            }}
            className="py-3.5 px-6 bg-[#6F73EE] hover:bg-[#5b5fd1] font-semibold text-white rounded-xl w-full text-base sm:text-lg transition cursor-pointer shadow-md active:scale-[0.99]"
          >
            Add to Cart
          </button>
          <ToastContainer />
        </div>
      </div>
    )
  );
};

export default ProductInner;
