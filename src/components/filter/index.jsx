// import { useState } from "react";
// import RangeSliderPkg from "react-range-slider-input";
// import "react-range-slider-input/dist/style.css";
// import { useNavigate, useSearchParams } from "react-router";
// const RangeSlider = RangeSliderPkg.default || RangeSliderPkg;

// const filterValues = {
//   category: ["beauty", "fragrances", "furniture"],
//   brand: ["Essence", "Glamour Beauty", "Chic Accessories", "Furniture Co."],
//   availabilityStatus: ["In Stock", "Low Stock", "Out of Stock"],
// };

// const Filter = () => {
//   const [price, setPrice] = useState([0, 100]);
//   const [filter, setFilter] = useState({});
//   let [searchParams] = useSearchParams();
//   const navigate = useNavigate();

//   function priceChangeHandler(e) {
//     setPrice(e);
//   }

//   function checkedHandler(e, name) {
//     // console.log(e, name);
//     const filterCopy = { ...filter };
//     if (e.target.checked) {
//       filterCopy[name] = e.target.id;
//       setFilter(filterCopy);
//     } else {
//       filterCopy[name] = null;
//       setFilter(filterCopy);
//     }
//   }

//   function filterBtnClickHandler() {
//     navigate(
//       `?search=${searchParams.get("search") ? searchParams.get("search") : ""}&priceFrom=${price[0]}&priceTo=${price[1]}${filter.category ? `&category=${filter.category}` : ""}${filter.brand ? `&brand=${filter.brand}` : ""}${filter.availabilityStatus ? `&availabilityStatus=${filter.availabilityStatus}` : ""}`,
//     );
//   }

//   // console.log(filter);
//   return (
//     <div className="bg-[#F4F7FB] p-5 rounded-xl flex flex-col gap-6 items-start min-w-[300px]">
//       <div className="flex flex-col gap-5 w-full">
//         <p className="font-semibold">Цена</p>
//         <RangeSlider
//           min={0}
//           max={300}
//           step={10}
//           value={price}
//           onInput={priceChangeHandler}
//         />{" "}
//         <div className="flex items-center gap-5">
//           <p className="bg-white px-3 py-2  rounded-sm">
//             {price[0].toLocaleString()}
//           </p>
//           <span className="h-0.5 w-4 block bg-black"></span>
//           <p className="bg-white px-3 py-2  rounded-sm">
//             {price[1].toLocaleString()}
//           </p>
//         </div>
//       </div>
//       <div className="flex flex-col gap-5 w-full">
//         <p className="font-semibold">Category</p>
//         {filterValues.category.map((category) => {
//           return (
//             <div key={category} className="flex gap-3">
//               <input
//                 className="checked:bg-white"
//                 type="checkbox"
//                 id={category}
//                 name={category}
//                 checked={filter.category === category}
//                 onChange={(e) => checkedHandler(e, "category")}
//               />
//               <label htmlFor={category}>
//                 {category.charAt(0).toUpperCase() + category.slice(1)}
//               </label>
//             </div>
//           );
//         })}
//       </div>
//       <div className="flex flex-col gap-5 w-full">
//         <p className="font-semibold">Brand</p>
//         {filterValues.brand.map((val) => {
//           return (
//             <div key={val} className="flex gap-3">
//               <input
//                 className="checked:bg-white"
//                 type="checkbox"
//                 id={val}
//                 name={val}
//                 checked={filter.brand === val}
//                 onChange={(e) => checkedHandler(e, "brand")}
//               />
//               <label htmlFor={val}>
//                 {val.replace(val.at(0), val.at(0).toUpperCase())}
//               </label>
//             </div>
//           );
//         })}
//       </div>
//       <div className="flex flex-col gap-5 w-full">
//         <p className="font-semibold">Status</p>
//         {filterValues.availabilityStatus.map((type) => {
//           return (
//             <div key={type} className="flex gap-3">
//               <input
//                 className="checked:bg-white"
//                 type="checkbox"
//                 id={type}
//                 name={type}
//                 checked={filter.availabilityStatus === type}
//                 onChange={(e) => checkedHandler(e, "availabilityStatus")}
//               />
//               <label htmlFor={type}>
//                 {type.replace(type.at(0), type.at(0).toUpperCase())}
//               </label>
//             </div>
//           );
//         })}
//       </div>

//       <button
//         onClick={filterBtnClickHandler}
//         className="bg-white text-blue-950 font-bold text-xl rounded-sm px-6 py-3.5 w-full hover:bg-blue-900 hover:text-white"
//       >
//         Filter
//       </button>
//     </div>
//   );
// };

// export default Filter;

{// {import { useState } from "react";
// import RangeSliderPkg from "react-range-slider-input";
// import "react-range-slider-input/dist/style.css";
// import { useNavigate, useSearchParams } from "react-router";

// const RangeSlider = RangeSliderPkg.default || RangeSliderPkg;

// const filterValues = {
// category: ["beauty", "fragrances", "furniture"],
// brand: ["Essence", "Glamour Beauty", "Chic Accessories", "Furniture Co."],
// availabilityStatus: ["In Stock", "Low Stock", "Out of Stock"],
// };

// const Filter = () => {
// let [searchParams] = useSearchParams();
// const navigate = useNavigate();

// const [price, setPrice] = useState([
//   Number(searchParams.get("priceFrom")) || 0,
//   Number(searchParams.get("priceTo")) || 300,
// ]);

// const [filter, setFilter] = useState({
//   category: searchParams.get("category") || null,
//   brand: searchParams.get("brand") || null,
//   availabilityStatus: searchParams.get("availabilityStatus") || null,
// });

// function priceChangeHandler(e) {
//   setPrice(e);
// }

// // To'g'rilangan funksiya: qiymat parametr sifatida uzatiladi
// function checkedHandler(e, name, value) {
//   setFilter((prev) => ({
//     ...prev,
//     [name]: e.target.checked ? value : null,
//   }));
// }

// function filterBtnClickHandler() {
//   const params = new URLSearchParams();

//   if (searchParams.get("search")) {
//     params.set("search", searchParams.get("search"));
//   }
//   params.set("priceFrom", price[0]);
//   params.set("priceTo", price[1]);

//   if (filter.category) params.set("category", filter.category);
//   if (filter.brand) params.set("brand", filter.brand);
//   if (filter.availabilityStatus)
//     params.set("availabilityStatus", filter.availabilityStatus);

//   navigate(`?${params.toString()}`);
// }

// function clearFilterHandler() {
//   setFilter({
//     category: null,
//     brand: null,
//     availabilityStatus: null,
//   });
//   setPrice([0, 300]);
//   navigate("/");
// }

// return (
//   <div className="bg-[#F4F7FB] p-5 rounded-2xl flex flex-col gap-5 items-start w-full border border-gray-100 shadow-sm">
//     {/* Narx filtri */}
//     <div className="flex flex-col gap-3 w-full border-b border-gray-200 pb-5">
//       <p className="font-semibold text-gray-800 text-lg">Цена</p>
//       <div className="px-1">
//         <RangeSlider
//           min={0}
//           max={300}
//           step={10}
//           value={price}
//           onInput={priceChangeHandler}
//         />
//       </div>
//       <div className="flex items-center justify-between gap-3 mt-2">
//         <div className="bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-center flex-1 font-medium text-sm text-gray-700 shadow-xs">
//           ${price[0].toLocaleString()}
//         </div>
//         <span className="h-0.5 w-3 bg-gray-400 shrink-0"></span>
//         <div className="bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-center flex-1 font-medium text-sm text-gray-700 shadow-xs">
//           ${price[1].toLocaleString()}
//         </div>
//       </div>
//     </div>

//     {/* Kategoriya filtri */}
//     <div className="flex flex-col gap-3 w-full border-b border-gray-200 pb-5">
//       <p className="font-semibold text-gray-800 text-lg">Category</p>
//       <div className="flex flex-col gap-2.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
//         {filterValues.category.map((category) => (
//           <label
//             key={category}
//             htmlFor={`cat-${category}`}
//             className="flex items-center gap-3 cursor-pointer text-gray-700 hover:text-black transition"
//           >
//             <input
//               type="checkbox"
//               id={`cat-${category}`}
//               checked={filter.category === category}
//               onChange={(e) => checkedHandler(e, "category", category)}
//               className="w-4 h-4 accent-[#6F73EE] cursor-pointer rounded"
//             />
//             <span className="text-sm font-medium">
//               {category.charAt(0).toUpperCase() + category.slice(1)}
//             </span>
//           </label>
//         ))}
//       </div>
//     </div>

//     {/* Brand filtri */}
//     <div className="flex flex-col gap-3 w-full border-b border-gray-200 pb-5">
//       <p className="font-semibold text-gray-800 text-lg">Brand</p>
//       <div className="flex flex-col gap-2.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
//         {filterValues.brand.map((val) => (
//           <label
//             key={val}
//             htmlFor={`brand-${val}`}
//             className="flex items-center gap-3 cursor-pointer text-gray-700 hover:text-black transition"
//           >
//             <input
//               type="checkbox"
//               id={`brand-${val}`}
//               checked={filter.brand === val}
//               onChange={(e) => checkedHandler(e, "brand", val)}
//               className="w-4 h-4 accent-[#6F73EE] cursor-pointer rounded"
//             />
//             <span className="text-sm font-medium">{val}</span>
//           </label>
//         ))}
//       </div>
//     </div>

//     {/* Status filtri */}
//     <div className="flex flex-col gap-3 w-full pb-2">
//       <p className="font-semibold text-gray-800 text-lg">Status</p>
//       <div className="flex flex-col gap-2.5 pr-1">
//         {filterValues.availabilityStatus.map((type) => (
//           <label
//             key={type}
//             htmlFor={`status-${type}`}
//             className="flex items-center gap-3 cursor-pointer text-gray-700 hover:text-black transition"
//           >
//             <input
//               type="checkbox"
//               id={`status-${type}`}
//               checked={filter.availabilityStatus === type}
//               onChange={(e) => checkedHandler(e, "availabilityStatus", type)}
//               className="w-4 h-4 accent-[#6F73EE] cursor-pointer rounded"
//             />
//             <span className="text-sm font-medium">{type}</span>
//           </label>
//         ))}
//       </div>
//     </div>

//     {/* Tugmalar */}
//     <div className="flex flex-col gap-2.5 w-full pt-2">
//       <button
//         onClick={filterBtnClickHandler}
//         className="bg-[#6F73EE] hover:bg-[#5b5fd1] text-white font-semibold text-base rounded-xl py-3 w-full transition cursor-pointer shadow-sm"
//       >
//         Filter
//       </button>

//       <button
//         onClick={clearFilterHandler}
//         className="bg-white hover:bg-gray-100 text-gray-700 border border-gray-300 font-semibold text-base rounded-xl py-2.5 w-full transition cursor-pointer"
//       >
//         Clear filter
//       </button>
//     </div>
//   </div>
// );
// };

// export default Filter;}
}

import { useState, useEffect } from "react";
import RangeSliderPkg from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
import { useNavigate, useSearchParams } from "react-router";

const RangeSlider = RangeSliderPkg.default || RangeSliderPkg;

const filterValues = {
  category: ["beauty", "fragrances", "furniture"],
  brand: ["Essence", "Glamour Beauty", "Chic Accessories", "Furniture Co."],
  availabilityStatus: ["In Stock", "Low Stock", "Out of Stock"],
};

const Filter = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [price, setPrice] = useState([
    Number(searchParams.get("priceFrom")) || 0,
    Number(searchParams.get("priceTo")) || 300,
  ]);

  const [filter, setFilter] = useState({
    category: searchParams.get("category") || null,
    brand: searchParams.get("brand") || null,
    availabilityStatus: searchParams.get("availabilityStatus") || null,
  });

  // URL o'zgarganda Filter state'larini sinxronlash (MUHIM!)
  useEffect(() => {
    setPrice([
      Number(searchParams.get("priceFrom")) || 0,
      Number(searchParams.get("priceTo")) || 300,
    ]);
    setFilter({
      category: searchParams.get("category") || null,
      brand: searchParams.get("brand") || null,
      availabilityStatus: searchParams.get("availabilityStatus") || null,
    });
  }, [searchParams]);

  function priceChangeHandler(e) {
    setPrice(e);
  }

  function checkedHandler(e, name, value) {
    setFilter((prev) => ({
      ...prev,
      [name]: e.target.checked ? value : null,
    }));
  }

  function filterBtnClickHandler() {
    const params = new URLSearchParams();

    // Qidiruv saqlanib qoladi
    if (searchParams.get("search")) {
      params.set("search", searchParams.get("search"));
    }
    
    params.set("priceFrom", price[0]);
    params.set("priceTo", price[1]);

    if (filter.category) params.set("category", filter.category);
    if (filter.brand) params.set("brand", filter.brand);
    if (filter.availabilityStatus)
      params.set("availabilityStatus", filter.availabilityStatus);

    navigate(`?${params.toString()}`);
  }

  function clearFilterHandler() {
    setFilter({
      category: null,
      brand: null,
      availabilityStatus: null,
    });
    setPrice([0, 300]);

    // Qidiruv so'zi bo'lsa, tozalaganda uni saqlab qolamiz
    const params = new URLSearchParams();
    if (searchParams.get("search")) {
      params.set("search", searchParams.get("search"));
    }

    navigate(params.toString() ? `?${params.toString()}` : "/");
  }

  return (
    <div className="bg-[#F4F7FB] p-5 rounded-2xl flex flex-col gap-5 items-start w-full border border-gray-100 shadow-sm">
      {/* Price Filter */}
      <div className="flex flex-col gap-3 w-full border-b border-gray-200 pb-5">
        <p className="font-semibold text-gray-800 text-lg">Price</p>
        <div className="px-1">
          <RangeSlider
            min={0}
            max={300}
            step={10}
            value={price}
            onInput={priceChangeHandler}
          />
        </div>
        <div className="flex items-center justify-between gap-3 mt-2">
          <div className="bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-center flex-1 font-medium text-sm text-gray-700 shadow-xs">
            ${price[0].toLocaleString()}
          </div>
          <span className="h-0.5 w-3 bg-gray-400 shrink-0"></span>
          <div className="bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-center flex-1 font-medium text-sm text-gray-700 shadow-xs">
            ${price[1].toLocaleString()}
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-col gap-3 w-full border-b border-gray-200 pb-5">
        <p className="font-semibold text-gray-800 text-lg">Category</p>
        <div className="flex flex-col gap-2.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
          {filterValues.category.map((category) => (
            <label
              key={category}
              htmlFor={`cat-${category}`}
              className="flex items-center gap-3 cursor-pointer text-gray-700 hover:text-black transition"
            >
              <input
                type="checkbox"
                id={`cat-${category}`}
                checked={filter.category === category}
                onChange={(e) => checkedHandler(e, "category", category)}
                className="w-4 h-4 accent-[#6F73EE] cursor-pointer rounded"
              />
              <span className="text-sm font-medium">
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Brand Filter */}
      <div className="flex flex-col gap-3 w-full border-b border-gray-200 pb-5">
        <p className="font-semibold text-gray-800 text-lg">Brand</p>
        <div className="flex flex-col gap-2.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
          {filterValues.brand.map((val) => (
            <label
              key={val}
              htmlFor={`brand-${val}`}
              className="flex items-center gap-3 cursor-pointer text-gray-700 hover:text-black transition"
            >
              <input
                type="checkbox"
                id={`brand-${val}`}
                checked={filter.brand === val}
                onChange={(e) => checkedHandler(e, "brand", val)}
                className="w-4 h-4 accent-[#6F73EE] cursor-pointer rounded"
              />
              <span className="text-sm font-medium">{val}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Status Filter */}
      <div className="flex flex-col gap-3 w-full pb-2">
        <p className="font-semibold text-gray-800 text-lg">Status</p>
        <div className="flex flex-col gap-2.5 pr-1">
          {filterValues.availabilityStatus.map((type) => (
            <label
              key={type}
              htmlFor={`status-${type}`}
              className="flex items-center gap-3 cursor-pointer text-gray-700 hover:text-black transition"
            >
              <input
                type="checkbox"
                id={`status-${type}`}
                checked={filter.availabilityStatus === type}
                onChange={(e) => checkedHandler(e, "availabilityStatus", type)}
                className="w-4 h-4 accent-[#6F73EE] cursor-pointer rounded"
              />
              <span className="text-sm font-medium">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-2.5 w-full pt-2">
        <button
          onClick={filterBtnClickHandler}
          className="bg-[#6F73EE] hover:bg-[#5b5fd1] text-white font-semibold text-base rounded-xl py-3 w-full transition cursor-pointer shadow-sm"
        >
          Filter
        </button>

        <button
          onClick={clearFilterHandler}
          className="bg-white hover:bg-gray-100 text-gray-700 border border-gray-300 font-semibold text-base rounded-xl py-2.5 w-full transition cursor-pointer"
        >
          Clear filter
        </button>
      </div>
    </div>
  );
};

export default Filter;