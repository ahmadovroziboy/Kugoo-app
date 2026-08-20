// import { useEffect, useState } from "react";
// import dron from "../../assets/dron.png";
// import Filter from "../../components/filter";
// import ProductCard from "../../components/product-card";
// import { axiosInstance } from "../../utils/axiosInstance";
// import { useSearchParams } from "react-router";

// const Home = () => {
//   const [productss, setProductss] = useState([]);
//   let [searchParams] = useSearchParams();

//   // console.log(
//   //   searchParams.get("search"),
//   //   searchParams.get("category"),
//   //   searchParams.get("brand"),
//   //   searchParams.get("availabilityStatus"),
//   //   searchParams.get("priceFrom"),
//   //   searchParams.get("priceTo"),
//   // );
//   useEffect(() => {
//     const getProductss = async () => {
//       try {
//         const res = await axiosInstance(
//           `/products?search=${searchParams.get("search") ? searchParams.get("search") : ""}&price-from=${searchParams.get("priceFrom")}&price-to=${searchParams.get("priceTo")}${searchParams.get("category") ? `&category=${searchParams.get("category")}` : ""}${searchParams.get("brand") ? `&brand=${searchParams.get("brand")}` : ""}${searchParams.get("availabilityStatus") ? `&availabilityStatus=${searchParams.get("availabilityStatus")}` : ""}`,
//         );
//         setProductss(res.data.products);
//         console.log(res);
//       } catch (error) {
//         console.log(error);
//       }
//     };
//     getProductss();
//   }, [searchParams]);
//   return (
//     <>
//       <div className="container bg-linear-to-r from-0% from-[#595959] to-[#3B3E46] max-h-[421px] rounded-xl mx-7 flex justify-between items-center mb-10">
//         <img className="h-full" src={dron} alt="Dron image" />
//         <div className="flex flex-col items-start gap-7 w-2/3">
//           <span className="bg-[#EE685F] rounded-sm px-2.5 py-1 text-white">
//             Акция
//           </span>
//           <p className="font-semibold text-white text-4xl max-w-[478px]">
//             ДО 01.09 БЕСПЛАТНАЯ ДОСТАВКА САМОКАТОВ ПО ВСЕЙ РОССИИ
//           </p>
//           <button className="bg-white rounded-sm px-6 py-3.5">
//             {" "}
//             Подробнее
//           </button>
//         </div>
//       </div>
//       <div className="container flex gap-3 items-start">
//         <Filter />
//         <div className="grid grid-cols-3 gap-4">
//           {productss?.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div>
//       </div>
//     </>
//   );
// };

// export default Home;

import { useEffect, useState } from "react";
import dron from "../../assets/dron.png";
import Filter from "../../components/filter";
import ProductCard from "../../components/product-card";
import { axiosInstance } from "../../utils/axiosInstance";
import { useSearchParams } from "react-router";
import { createPortal } from "react-dom";

const Home = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  let [searchParams] = useSearchParams();

  // 1. API'dan barcha mahsulotlarni bir marta yuklab olish (limit=100)
  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await axiosInstance("/products?limit=100");
        setProducts(res.data.products);
      } catch (error) {
        console.log(error);
      }
    };
    getProducts();
  }, []);

  // 2. URL'dagi searchParams o'zgarganda frontend'da filtrlash
  useEffect(() => {
    let result = [...products];

    const search = searchParams.get("search");
    const category = searchParams.get("category");
    const brand = searchParams.get("brand");
    const availabilityStatus = searchParams.get("availabilityStatus");
    const priceFrom = searchParams.get("priceFrom");
    const priceTo = searchParams.get("priceTo");

    // if (search) {
    //   result = result.filter((p) =>
    //     p.title.toLowerCase().includes(search.toLowerCase()),
    //   );
    // }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          // p.description?.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q) ||
          p.availabilityStatus?.toLowerCase().includes(q),
      );
    }
    if (category) {
      result = result.filter((p) => p.category === category);
    }
    if (brand) {
      result = result.filter((p) => p.brand === brand);
    }
    if (availabilityStatus) {
      result = result.filter(
        (p) => p.availabilityStatus === availabilityStatus,
      );
    }
    if (priceFrom && priceTo) {
      result = result.filter(
        (p) => p.price >= Number(priceFrom) && p.price <= Number(priceTo),
      );
    }
    console.log(result);

    setFilteredProducts(result);
  }, [searchParams, products]);

  return (
    <>
      {/* Promotion Banner */}
      <div className="container bg-gradient-to-r from-[#595959] to-[#3B3E46] rounded-2xl p-6 sm:p-10 lg:p-12 flex justify-between items-center mb-10 overflow-hidden min-h-[320px] relative shadow-md">
        {/* Left Text Content */}
        <div className="flex flex-col items-start gap-4 sm:gap-6 w-full lg:w-3/5 z-10">
          <span className="bg-[#EE685F] rounded-md px-3 py-1 text-xs sm:text-sm font-semibold text-white tracking-wide uppercase">
            Special Offer
          </span>
          <p className="font-bold text-white text-xl sm:text-3xl lg:text-4xl leading-tight max-w-[520px]">
            FREE DELIVERY ON ALL SCOOTERS UNTIL SEPTEMBER 1ST
          </p>
          
          <button
            onClick={() => setIsOpen(true)}
            className="bg-white hover:bg-gray-100 text-gray-900 font-semibold rounded-xl px-6 py-3 transition cursor-pointer text-sm sm:text-base shadow-md active:scale-95"
          >
            Learn More
          </button>
        </div>

        {/* Right Image */}
        <img
          src={dron}
          alt="Scooter / Drone Banner"
          className="hidden lg:block absolute right-4 bottom-0 h-[110%] w-auto object-contain object-bottom pointer-events-none drop-shadow-2xl"
        />
      </div>

      {/* Main Content: Filter and Product Grid */}
      <div className="container flex flex-col md:flex-row gap-6 md:gap-8 items-start mb-12">
        {/* Sidebar Filter */}
        <aside className="w-full md:w-64 lg:w-72 shrink-0 md:sticky md:top-6 z-10">
          <Filter />
        </aside>

        {/* Product Grid */}
        <main className="flex-1 w-full">
          {filteredProducts && filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200 flex flex-col items-center justify-center gap-2">
              <span className="text-3xl">🔍</span>
              <p className="text-gray-600 font-semibold text-lg">
                No products found
              </p>
              <p className="text-gray-400 text-sm">
                Try adjusting your search or filter parameters.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Portfolio Info Modal via createPortal */}
      {isOpen &&
        createPortal(
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-gray-100 relative flex flex-col gap-5 text-left">
              
              {/* Close (X) button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition cursor-pointer"
              >
                ✕
              </button>

              {/* Icon & Title */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-[#6F73EE] text-2xl font-bold">
                  💻
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    About This Project
                  </h3>
                  <p className="text-xs text-[#6F73EE] font-medium">
                    Portfolio Demonstration
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                This website is a non-commercial portfolio project created for practice and software development demonstration purposes only. It is <strong>not</strong> an official store and has no affiliation with the actual KUGOO brand.
              </p>

              {/* Developer Details */}
              <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-gray-100 flex flex-col gap-2.5 text-xs text-gray-700">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-medium">Developer:</span>
                  <span className="font-semibold text-gray-900">Ahmadov Ro'ziboy</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-medium">Tech Stack:</span>
                  <span className="font-semibold text-gray-900">React • Tailwind CSS • REST API</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-medium">Telegram:</span>
                  <a
                    href="https://t.me/ahmadovroziboy"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#6F73EE] hover:underline"
                  >
                    @ahmadovroziboy
                  </a>
                </div>
              </div>

              {/* Got it button */}
              <button
                onClick={() => setIsOpen(false)}
                className="w-full py-3 bg-[#6F73EE] hover:bg-[#5b5fd1] text-white font-semibold rounded-xl transition cursor-pointer text-sm shadow-sm active:scale-[0.98]"
              >
                Got it, thanks!
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default Home;
