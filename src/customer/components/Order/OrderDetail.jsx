import React from 'react';
import OrderTracker from './OrderTracker';
import OrderItemCard from './OrderItemCard';


const AddressCard = () => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-2">Pincode</h2>
      <p className="text-gray-600">400706</p>
      <div className="border-t border-gray-200 my-4"></div>
      <p className="font-medium text-gray-800">John Doe</p>
      <p className="text-gray-600">
        1234, Park Avenue,
        <br />
        Navi Mumbai, Maharashtra, 400706
      </p>
      <div className="text-gray-600">
        <p className="mt-2">Phone: +91-9876543210</p>
      </div>
    </div>
  );
};

const OrderDetail = () => {
  
  const mockOrder = {
    id: 1,
    productName: 'Elegant Quartz Watch',
    status: 'on_the_way',
    deliveryDate: '2023-11-20',
    imageUrl: 'https://placehold.co/100x100/A0A0A0/FFFFFF?text=Watch',
    price: 150,
  };

  return (
    <div className="bg-gray-50 min-h-screen p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-8 sm:mb-12">
          Order Details
        </h1>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <OrderTracker activeStep={2} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          

          <div className="lg:col-span-1">
            <AddressCard />
          </div>

          <div className="lg:col-span-2">
            <OrderItemCard item={mockOrder} />
          </div>

          
          
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
