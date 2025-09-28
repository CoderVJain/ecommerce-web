// import React from "react";

// const HomeSectionCard = ({ product }) => {
//   return (
//     <div className="cursor-pointer flex flex-col items-center bg-white rounded-lg shadow-lg overflow-hidden w-[15rem] mx-3 transition-transform duration-300 transform hover:scale-105">
//       <div className="h-[13rem] w-[10rem] overflow-hidden rounded-t-lg">
//         <img
//           className="object-cover object-top h-full w-full"
//           src={product.imageUrl}
//           alt={product.title}
//         />
//       </div>

//       <div className="p-4 w-full">
//         <h3 className="text-lg font-bold text-gray-900 overflow-hidden text-ellipsis whitespace-nowrap">
//           {product.brand}
//         </h3>
//         <p className="mt-1 text-sm text-gray-700 overflow-hidden text-ellipsis whitespace-nowrap">
//           {product.title}
//         </p>

//         <div className="flex items-center mt-2">
//           <p className="text-lg font-bold text-gray-900">
//             ₹{product.discountedPrice}
//           </p>
//           <p className="text-sm line-through text-gray-500 ml-2">
//             ₹{product.price}
//           </p>
//           <p className="text-sm font-semibold text-green-600 ml-2">
//             {product.discountPercent}% off
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HomeSectionCard;

import React from "react";

const HomeSectionCard = ({ product }) => {
  return (
    <div className="cursor-pointer flex flex-col bg-white rounded-lg shadow-lg overflow-hidden mx-3 transition-transform duration-300 transform hover:scale-105">
      {/* Image Section */}
      <div className="h-[16rem] w-full overflow-hidden">
        <img
          className="object-cover object-top h-full w-full"
          src={product.imageUrl}
          alt={product.title}
        />
      </div>

      {/* Content Section */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 overflow-hidden text-ellipsis whitespace-nowrap">
          {product.brand}
        </h3>
        <p className="mt-1 text-sm text-gray-700 overflow-hidden text-ellipsis whitespace-nowrap">
          {product.title}
        </p>

        <div className="flex items-center mt-2">
          <p className="text-lg font-bold text-gray-900">
            ₹{product.discountedPrice}
          </p>
          <p className="text-sm line-through text-gray-500 ml-2">
            ₹{product.price}
          </p>
          <p className="text-sm font-semibold text-green-600 ml-2">
            {product.discountPercent}% off
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomeSectionCard;
