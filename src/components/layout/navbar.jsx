// import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
// import "./navbar.css";
// import seachSvg from "/src/assets/search.svg";
// import { useRef } from "react";

// const Navbar = () => {
//   const navigate = useNavigate()
//   let [searchParams] = useSearchParams()
//   const inputRef = useRef()

//   function searchBtnHandler(e){
//     const params = new URLSearchParams();

//     if (searchParams.get("search")) {
//       params.set("search", searchParams.get("search"));
//     }
//     params.set("priceFrom", price[0]);
//     params.set("priceTo", price[1]);

//     if (filter.category) params.set("category", filter.category);
//     if (filter.brand) params.set("brand", filter.brand);
//     if (filter.availabilityStatus)
//       params.set("availabilityStatus", filter.availabilityStatus);

//     navigate(`?${params.toString()}`);
//   }

//   return (
//     <>
//       {" "}
//       <div className="flex justify-between container items-center  border-b-1 border-[#ECF3FF]">
//         <ul className="flex gap-7">
//           <li>
//             <Link to={"/"} className="text-gray-600 text-xl hover:opacity-70">
//               Servis
//             </Link>
//           </li>
//           <li>
//             <Link to={"/"} className="text-gray-600 text-xl hover:opacity-70">
//               Nimadir
//             </Link>
//           </li>
//           <li>
//             <Link to={"/"} className="text-gray-600 text-xl hover:opacity-70">
//               Telefon
//             </Link>
//           </li>
//           <li className="flex gap-2">
//             <a href="">
//               <img
//                 src="/src/assets/viber.avif"
//                 alt="viber"
//                 className="rasmlar inline"
//               />
//             </a>
//             <a href="">
//               <img
//                 src="/src/assets/image.png"
//                 alt="whatsapp"
//                 className="rasmlar inline"
//               />
//             </a>
//             <a href="">
//               <img
//                 src="/src/assets/Telegram_logo_icon.svg.webp"
//                 alt="telegram"
//                 className="rasmlar inline"
//               />
//             </a>
//           </li>
//         </ul>
//         <p className="font-semibold hover:opacity-70">
//           {" "}
//           <a href="tel: +998 90 616 32 45"> +998 90 616 32 45</a>{" "}
//         </p>
//       </div>
//       <div className="flex justify-between items-center container ">
//         <h1 className="font-bold text-3xl">KUGOO</h1>

//         <div className="border-2 rounded-sm flex border-[#6F73EE] w-1/3">
//           <input
//             type="text"
//             placeholder="Search product"
//             className="px-4 py-2 w-[100%] outline-0"
//             ref={inputRef}
//           />
//           <button  onClick={searchBtnHandler}
//           className="bg-[#6f73ee] cursor-pointer w-[10%] p-1">
//             <img src={seachSvg} alt="search" className="w-5 ml-1" />
//           </button>
//         </div>

//         <div className="flex gap-1 items-center">
//           <img src="/src/assets/shopping-cart.jpg" className="shoppingAh " />
//           <p className="font-semibold">Savatcha</p>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Navbar;




// import { Link } from "react-router";

// // Assetlarni to'g'ri import qilish (Vite build uchun)
// import searchSvg from "../../assets/search.svg";
// import viberIcon from "../../assets/viber.png";
// import whatsappIcon from "../../assets/image.png";
// import telegramIcon from "../../assets/Telegram_logo_icon.svg.webp";
// import cartIcon from "../../assets/shopping-cart.jpg";

// const Navbar = ({
//   inputRef,
//   searchParams,
//   handleKeyDown,
//   searchBtnHandler,
// }) => {
//   return (
//     <header className="w-full bg-white border-b border-gray-100 shadow-xs">
//       {/* Top Small Bar */}
//       <div className="border-b border-[#ECF3FF] bg-[#F8FAFC] py-2">
//         <div className="container flex justify-between items-center text-sm text-gray-600">
//           <ul className="hidden md:flex items-center gap-6">
//             <li>
//               <Link to="/" className="hover:text-[#6F73EE] transition">
//                 Service
//               </Link>
//             </li>
//             <li>
//               <Link to="/" className="hover:text-[#6F73EE] transition">
//                 Features
//               </Link>
//             </li>
//             <li>
//               <Link to="/" className="hover:text-[#6F73EE] transition">
//                 Contacts
//               </Link>
//             </li>
//             <li className="flex items-center gap-3 ml-2 border-l border-gray-200 pl-4">
//               <a href="#" className="hover:opacity-80 transition">
//                 <img
//                   src={viberIcon}
//                   alt="viber"
//                   className="w-5 h-5 object-contain"
//                 />
//               </a>
//               <a href="#" className="hover:opacity-80 transition">
//                 <img
//                   src={whatsappIcon}
//                   alt="whatsapp"
//                   className="w-5 h-5 object-contain"
//                 />
//               </a>
//               <a
//                 href="https://t.me/ahmadovroziboy"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="hover:opacity-80 transition"
//               >
//                 <img
//                   src={telegramIcon}
//                   alt="telegram"
//                   className="w-5 h-5 object-contain"
//                 />
//               </a>
//             </li>
//           </ul>

//           <div className="flex items-center justify-between w-full md:w-auto font-semibold text-gray-700">
//             <span className="md:hidden text-xs text-gray-400">
//               Contact us:
//             </span>
//             <a
//               href="tel:+998906163245"
//               className="hover:text-[#6F73EE] transition"
//             >
//               +998 90 616 32 45
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* Main Navbar */}
//       <div className="container py-4 flex flex-col md:flex-row justify-between items-center gap-4">
//         {/* Logo */}
//         <h1 className="font-extrabold text-3xl tracking-tight text-gray-900">
//           <Link to="/" className="hover:text-[#6F73EE] transition">
//             KUGOO
//           </Link>
//         </h1>

//         {/* Search Bar */}
//         <div className="flex items-center border-2 border-[#6F73EE] rounded-xl overflow-hidden w-full md:w-1/2 lg:w-5/12 focus-within:ring-2 focus-within:ring-[#6F73EE]/20 transition">
//           <input
//             type="text"
//             placeholder="Search products..."
//             className="px-4 py-2.5 w-full outline-none text-gray-700 text-sm"
//             ref={inputRef}
//             // defaultValue={searchParams?.get("search") || ""}
//             // onKeyDown={handleKeyDown}
//           />
//           <button
//             type="button"
//             onClick={searchBtnHandler}
//             className="bg-[#6F73EE] hover:bg-[#5b5fd1] text-white px-5 py-2.5 transition flex items-center justify-center shrink-0 cursor-pointer"
//           >
//             <img
//               src={searchSvg}
//               alt="search"
//               className="w-5 h-5 invert brightness-0"
//             />
//           </button>
//         </div>

//         {/* Cart */}
//         <Link
//           to="/cart"
//           className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 transition text-gray-700 hover:text-[#6F73EE]"
//         >
//           <img src={cartIcon} alt="cart" className="w-6 h-6 object-contain" />
//           <span className="font-semibold text-sm">Cart</span>
//         </Link>
//       </div>
//     </header>
//   );
// };

// export default Navbar;

import { useRef } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";

import searchSvg from "../../assets/search.svg";
import viberIcon from "../../assets/viber.png";
import whatsappIcon from "../../assets/image.png";
import telegramIcon from "../../assets/Telegram_logo_icon.svg.webp";
import cartIcon from "../../assets/shopping-cart.jpg";

const Navbar = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault(); // Sahifa qayta yuklanishini to'xtatadi
    const query = inputRef.current?.value.trim();
    const params = new URLSearchParams(searchParams);

    if (query) {
      params.set("search", query);
    } else {
      params.delete("search");
    }

    

    // Boshqa sahifada bo'linsa ham har doim Home (/) ga o'tkazib parametrni ulaydi
    navigate(`/?${params.toString()}`);
    
  };

  return (
    <header className="w-full bg-white border-b border-gray-100 shadow-xs">
      {/* Top Small Bar */}
      <div className="border-b border-[#ECF3FF] bg-[#F8FAFC] py-2">
        <div className="container flex justify-between items-center text-sm text-gray-600">
          <ul className="hidden md:flex items-center gap-6">
            <li><Link to="/" className="hover:text-[#6F73EE] transition">Service</Link></li>
            <li><Link to="/" className="hover:text-[#6F73EE] transition">Features</Link></li>
            <li><Link to="/" className="hover:text-[#6F73EE] transition">Contacts</Link></li>
            <li className="flex items-center gap-3 ml-2 border-l border-gray-200 pl-4">
              <a href="#" className="hover:opacity-80 transition">
                <img src={viberIcon} alt="viber" className="w-5 h-5 object-contain" />
              </a>
              <a href="#" className="hover:opacity-80 transition">
                <img src={whatsappIcon} alt="whatsapp" className="w-5 h-5 object-contain" />
              </a>
              <a href="https://t.me/ahmadovroziboy" target="_blank" rel="noreferrer" className="hover:opacity-80 transition">
                <img src={telegramIcon} alt="telegram" className="w-5 h-5 object-contain" />
              </a>
            </li>
          </ul>

          <div className="flex items-center justify-between w-full md:w-auto font-semibold text-gray-700">
            <span className="md:hidden text-xs text-gray-400">Contact us:</span>
            <a href="tel:+998906163245" className="hover:text-[#6F73EE] transition">
              +998 90 616 32 45
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="font-extrabold text-3xl tracking-tight text-gray-900">
          <Link to="/" className="hover:text-[#6F73EE] transition">KUGOO</Link>
        </h1>

        {/* Qidiruv Formasi */}
        <form 
          onSubmit={handleSearch} 
          className="flex items-center border-2 border-[#6F73EE] rounded-xl overflow-hidden w-full md:w-1/2 lg:w-5/12 focus-within:ring-2 focus-within:ring-[#6F73EE]/20 transition"
        >
          <input
            key={searchParams.get("search")}
            type="text"
            placeholder="Search products..."
            className="px-4 py-2.5 w-full outline-none text-gray-700 text-sm"
            ref={inputRef}
            defaultValue={searchParams.get("search") || ""}
          />
          <button
            type="submit"
            className="bg-[#6F73EE] hover:bg-[#5b5fd1] text-white px-5 py-2.5 transition flex items-center justify-center shrink-0 cursor-pointer"
          >
            <img
              src={searchSvg}
              alt="search"
              className="w-5 h-5 invert brightness-0 pointer-events-none"
            />
          </button>
        </form>

        <Link
          to="/cart"
          className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 transition text-gray-700 hover:text-[#6F73EE]"
        >
          <img src={cartIcon} alt="cart" className="w-6 h-6 object-contain" />
          <span className="font-semibold text-sm">Cart</span>
        </Link>
      </div>
    </header>
  );
};

export default Navbar;