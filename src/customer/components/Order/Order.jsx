import React, { useEffect, useState } from 'react';
import OrderFilter from './OrderFilter';
import OrderCard from './OrderCard';
import { useDispatch, useSelector } from 'react-redux';
import { getUserOrders } from '../../../State/Order/orderSlice';

// const mockOrders = [
//   {
//     id: 1,
//     productName: 'Elegant Quartz Watch',
//     status: 'on_the_way',
//     deliveryDate: '2023-11-20',
//     imageUrl: 'https://placehold.co/100x100/A0A0A0/FFFFFF?text=Watch',
//     price: 150,
//   },
//   {
//     id: 2,
//     productName: 'Wireless Bluetooth Headphones',
//     status: 'delivered',
//     deliveryDate: '2023-11-15',
//     imageUrl: 'https://placehold.co/100x100/505050/FFFFFF?text=Headphones',
//     price: 85,
//   },
//   {
//     id: 3,
//     productName: 'Stylish Leather Backpack',
//     status: 'cancelled',
//     deliveryDate: null,
//     imageUrl: 'https://placehold.co/100x100/C0C0C0/303030?text=Backpack',
//     price: 60,
//   },
//   {
//     id: 4,
//     productName: 'Classic Denim Jacket',
//     status: 'on_the_way',
//     deliveryDate: '2023-11-22',
//     imageUrl: 'https://placehold.co/100x100/D0D0D0/202020?text=Jacket',
//     price: 75,
//   },
//   {
//     id: 5,
//     productName: 'Professional Gaming Mouse',
//     status: 'delivered',
//     deliveryDate: '2023-11-18',
//     imageUrl: 'https://placehold.co/100x100/E0E0E0/101010?text=Mouse',
//     price: 45,
//   },
// ];


const Order = () => {
  const dispatch = useDispatch();
  const [selectedStatus, setSelectedStatus] = useState([]);
  const {orders} = useSelector((store) => store.order);


 

  useEffect(() => {
    dispatch(getUserOrders());
  }, [dispatch]);

  const handleStatusChange = (status) => {
    setSelectedStatus((prevStatus) => {
      if (prevStatus.includes(status)) {
        return prevStatus.filter((s) => s !== status);
      } else {
        return [...prevStatus, status];
      }
    });
  };

  



  
  // const filteredOrders = mockOrders.filter((order) => {
    
  //   if (selectedStatus.length === 0) {
  //     return true;
  //   }
  //   return selectedStatus.includes(order.status);
  // });

  return (
    <div className="bg-gray-50 min-h-screen p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-8 sm:mb-12">
          Your Orders
        </h1>
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-1/4">
            <OrderFilter
              selectedStatus={selectedStatus}
              onStatusChange={handleStatusChange}
            />
          </div>

          {/* This section is now populated with order cards */}
          <div className="w-full lg:w-3/4">
            {orders?.length > 0 ? (
              orders?.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
                <p>No orders found with the selected filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;
