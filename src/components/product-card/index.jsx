import { Link } from "react-router";

const ProductCard = ({ product }) => {
  // Chegirmasiz asl narxni hisoblash
  const originalPrice = product.discountPercentage
    ? Math.round(product.price / (1 - product.discountPercentage / 100))
    : null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden group h-full">
      {/* Rasm qismi */}
      <Link to={`/product/${product.id}`} className="block overflow-hidden relative">
        <div className="w-full h-52 bg-[#F4F7FB] p-4 flex items-center justify-center">
          <img
            className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
            src={product.images[0]}
            alt={product.title}
          />
        </div>
      </Link>

      {/* Kontent qismi */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <Link to={`/product/${product.id}`}>
            <h3 className="font-semibold text-gray-800 text-base hover:text-[#6F73EE] transition line-clamp-1">
              {product.title}
            </h3>
          </Link>
          <p className="text-gray-500 text-xs mt-1 line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Narx va Batfsil tugmasi */}
        <div className="flex flex-col gap-3 pt-2 border-t border-gray-100">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-gray-900">
              ${product.price}
            </span>
            {originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                ${originalPrice}
              </span>
            )}
          </div>

          <Link
            to={`/product/${product.id}`}
            className="w-full text-center py-2.5 bg-[#6F73EE] hover:bg-[#5b5fd1] text-white font-medium rounded-xl text-sm transition cursor-pointer active:scale-95 shadow-xs"
          >
            More details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;