// // import React from 'react';
// // import { useNavigate } from 'react-router-dom';

// // const OrderCard = ({ order }) => {
// //   const navigate = useNavigate();

// //   console.log(order.orderItems);

// //   const handleOrderDetail = () => {
// //     navigate(`/account/order/${order.id}`);
// //   };

// //   // Function to get status classes for each item
// //   const getStatusClass = (status) => {
// //     switch (status) {
// //       case 'PLACED':
// //         return 'bg-yellow-100 text-yellow-800';
// //       case 'CONFIRMED':
// //         return 'bg-green-100 text-green-800';
// //       case 'SHIPPED':
// //         return 'bg-red-100 text-red-800';
// //       case 'DELIVERED':
// //         return 'bg-blue-100 text-blue-800';
// //       default:
// //         return 'bg-gray-100 text-gray-800';
// //     }
// //   };

// //   return (
// //     <div className="bg-white rounded-lg shadow-md p-6 mb-4">
// //       {order.orderItems.map((item, idx) => (
// //         <div key={idx} className="flex items-center space-x-4 mb-4 last:mb-0">
// //           {/* Product Image */}
// //           <div className="flex-shrink-0">
// //             <img
// //               className="w-20 h-20 rounded-lg object-cover"
// //               src={item.product.imageUrl}
// //               alt={item.product.brand}
// //             />
// //           </div>

// //           {/* Product Details */}
// //           <div className="flex-1 min-w-0">
// //             <h3
// //               onClick={handleOrderDetail}
// //               className="cursor-pointer text-lg font-semibold text-gray-900 truncate"
// //             >
// //               {item.product.brand}
// //             </h3>
// //             <p className="text-sm text-gray-500">
// //               Order ID: #{String(order.id).padStart(6, '0')}
// //             </p>
// //             <p className="text-sm font-medium text-gray-900">
// //               ${item.discountedPrice}
// //             </p>
// //           </div>

// //           {/* Status and Delivery Date */}
// //           <div className="flex flex-col items-end space-y-1">
// //             <span
// //               className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusClass(
// //                 item.orderStatus
// //               )}`}
// //             >
// //               {item.orderStatus}
// //             </span>

// //             {item.deliveryDate && (
// //               <p className="text-sm text-gray-500">
// //                 Delivered on: {new Date(item.deliveryDate).toLocaleDateString()}
// //               </p>
// //             )}
// //           </div>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // };

// // export default OrderCard;

// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// const OrderCard = ({ order }) => {
//   const navigate = useNavigate();

//   const handleOrderDetail = () => {
//     navigate(`/account/order/${order.id}`);
//   };

//   // Function to get status classes
//   const getStatusClass = (status) => {
//     switch (status) {
//       case 'PLACED':
//         return 'bg-yellow-100 text-yellow-800';
//       case 'CONFIRMED':
//         return 'bg-green-100 text-green-800';
//       case 'SHIPPED':
//         return 'bg-red-100 text-red-800';
//       case 'DELIVERED':
//         return 'bg-blue-100 text-blue-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };

//   if (!order?.orderItems || order.orderItems.length === 0) {
//     return (
//       <div className="bg-white rounded-lg shadow-md p-6 mb-4 text-center text-gray-500">
//         No items in this order.
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white rounded-lg shadow-md p-6 mb-4">
//       {order.orderItems.map((item, idx) => (
//         <div key={idx} className="flex items-center space-x-4 mb-4 last:mb-0">
//           {/* Product Image */}
//           <div className="flex-shrink-0">
//             <img
//               className="w-20 h-20 rounded-lg object-cover"
//               src={item.product.imageUrl}
//               alt={item.product.brand}
//             />
//           </div>

//           {/* Product Details */}
//           <div className="flex-1 min-w-0">
//             <h3
//               onClick={handleOrderDetail}
//               className="cursor-pointer text-lg font-semibold text-gray-900 truncate"
//             >
//               {item.product.brand}
//             </h3>
//             <p className="text-sm text-gray-500">
//               Order ID: #{String(order.id).padStart(6, '0')}
//             </p>
//             <p className="text-sm font-medium text-gray-900">
//               ${item.discountedPrice}
//             </p>
//           </div>

//           {/* Status and Delivery Date */}
//           <div className="flex flex-col items-end space-y-1">
//             <span
//               className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusClass(
//                 order.orderStatus
//               )}`}
//             >
//               {order.orderStatus}
//             </span>

//             {order.deliveryDate && (
//               <p className="text-sm text-gray-500">
//                 Delivered on: {new Date(order.deliveryDate).toLocaleDateString()}
//               </p>
//             )}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default OrderCard;

import React from 'react';
import { useNavigate } from 'react-router-dom';

const OrderCard = ({ order }) => {
  const navigate = useNavigate();

  const handleOrderDetail = () => {
    navigate(`/account/order/${order.id}`);
  };

  // Function to get status classes
  const getStatusClass = (status) => {
    switch (status) {
      case 'PLACED':
        return 'bg-yellow-100 text-yellow-800';
      case 'CONFIRMED':
        return 'bg-green-100 text-green-800';
      case 'SHIPPED':
        return 'bg-red-100 text-red-800';
      case 'DELIVERED':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // ✅ Check here first
  if (!order?.orderItems || order.orderItems.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-4 text-center text-gray-500">
        No items in this order.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      {order.orderItems.map((item, idx) => (
        <div key={idx} className="flex items-center space-x-4 mb-4 last:mb-0">
          {/* Product Image */}
          <div className="flex-shrink-0">
            <img
              className="w-20 h-20 rounded-lg object-cover"
              src={item.product.imageUrl}
              alt={item.product.brand}
            />
          </div>

          {/* Product Details */}
          <div className="flex-1 min-w-0">
            <h3
              onClick={handleOrderDetail}
              className="cursor-pointer text-lg font-semibold text-gray-900 truncate"
            >
              {item.product.brand}
            </h3>
            <p className="text-sm text-gray-500">
              Order ID: #{String(order.id).padStart(6, '0')}
            </p>
            <p className="text-sm font-medium text-gray-900">
              ${item.discountedPrice}
            </p>
          </div>

          {/* Status */}
          <div className="flex flex-col items-end space-y-1">
            <span
              className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusClass(
                order.orderStatus
              )}`}
            >
              {order.orderStatus}
            </span>

            {order.deliveryDate && (
              <p className="text-sm text-gray-500">
                Delivered on: {new Date(order.deliveryDate).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderCard;
