// import React, { useEffect, useState, useMemo } from 'react';
// import OrderFilter from './OrderFilter';
// import OrderCard from './OrderCard';
// import { useDispatch, useSelector } from 'react-redux';
// import { getUserOrders } from '../../../State/Order/orderSlice';

// const Order = () => {
//   const dispatch = useDispatch();
//   const [selectedStatus, setSelectedStatus] = useState([]);
//   const { orders } = useSelector((store) => store.order);

//   useEffect(() => {
//     dispatch(getUserOrders());
//   }, [dispatch]);

//   const handleStatusChange = (status) => {
//     setSelectedStatus((prevStatus) =>
//       prevStatus.includes(status)
//         ? prevStatus.filter((s) => s !== status)
//         : [...prevStatus, status]
//     );
//   };

//   // ✅ Filter orders based on selected statuses
//   const filteredOrders = useMemo(() => {
//     if (!orders) return [];
//     if (selectedStatus.length === 0) return orders;
//     return orders.filter((order) =>
//       selectedStatus.includes(order.orderStatus.toLowerCase())
//     );
//   }, [orders, selectedStatus]);

//   return (
//     <div className="bg-gray-50 min-h-screen p-4 sm:p-8 font-sans">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-8 sm:mb-12">
//           Your Orders
//         </h1>

//         <div className="flex flex-col lg:flex-row gap-8">
//           {/* Sidebar Filter */}
//           <div className="w-full lg:w-1/4">
//             <OrderFilter
//               selectedStatus={selectedStatus}
//               onStatusChange={handleStatusChange}
//             />
//           </div>

//           {/* Orders Section */}
//           <div className="w-full lg:w-3/4">
//             {filteredOrders.length > 0 ? (
//               filteredOrders.map((order) => (
//                 <OrderCard key={order.id} order={order} />
//               ))
//             ) : (
//               <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
//                 <p>No orders found with the selected filters.</p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Order;

import React, { useEffect, useState, useMemo } from 'react';
import OrderFilter from './OrderFilter';
import OrderCard from './OrderCard';
import { useDispatch, useSelector } from 'react-redux';
import { getUserOrders } from '../../../State/Order/orderSlice';

const Order = () => {
  const dispatch = useDispatch();
  const [selectedStatus, setSelectedStatus] = useState([]);
  const { orders } = useSelector((store) => store.order);

  useEffect(() => {
    dispatch(getUserOrders());
  }, [dispatch]);

  const handleStatusChange = (status) => {
    setSelectedStatus((prevStatus) =>
      prevStatus.includes(status)
        ? prevStatus.filter((s) => s !== status)
        : [...prevStatus, status]
    );
  };

  // Filter orders based on selected statuses
  const filteredOrders = useMemo(() => {
    if (!orders || orders.length === 0) return [];
    if (selectedStatus.length === 0) return orders;
    return orders.filter((order) =>
      selectedStatus.includes(order.orderStatus.toLowerCase())
    );
  }, [orders, selectedStatus]);

  return (
    <div className="bg-gray-50 min-h-screen p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-8 sm:mb-12">
          Your Orders
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filter */}
          <div className="w-full lg:w-1/4">
            <OrderFilter
              selectedStatus={selectedStatus}
              onStatusChange={handleStatusChange}
            />
          </div>

          {/* Orders Section */}
          <div className="w-full lg:w-3/4">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
                {orders?.length === 0
                  ? 'You have no orders yet.'
                  : 'No orders found with the selected filters.'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;
