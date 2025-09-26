import React from 'react'
import { useNavigate } from 'react-router-dom';



const OrderCard = ({ order }) => {

  
  // Determine the color for the status pill
  let statusColor = '';
  switch (order.orderStatus) {
    case 'PLACED':
      statusColor = 'bg-yellow-100 text-yellow-800';
      break;
    case 'CONFIRMED':
      statusColor = 'bg-green-100 text-green-800';
      break;
    case 'SHIPPED':
      statusColor = 'bg-red-100 text-red-800';
      break;
    case 'DELIVERED':
      statusColor = 'bg-blue-100 text-blue-800';
      break;
    default:
      statusColor = 'bg-gray-100 text-gray-800';
  }

  const navigate = useNavigate();

  const handleOrderDetail = () =>{
    navigate(`/account/order/${3}`)
  }

  return (
    <div  className=" flex items-center space-x-4 bg-white rounded-lg shadow-md p-6 mb-4">
      <div className="flex-shrink-0">
        <img
          className="w-20 h-20 rounded-lg object-cover"
          src={order?.orderItems?.[0]?.product?.imageUrl}
          alt={order?.orderItems?.[0]?.product?.brand}
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 onClick={handleOrderDetail} className="cursor-pointer text-lg font-semibold text-gray-900 truncate">
          {order?.orderItems?.[0]?.product?.brand}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Order ID: #{String(order.id).padStart(6, '0')}
        </p>
        <p className="mt-1 text-sm font-medium text-gray-900">
          ${order?.orderItems?.[0]?.discountedPrice}
        </p>
      </div>
      <div className="flex flex-col items-end space-y-2">
        <span
          className={`px-3 py-1 text-xs font-semibold rounded-full ${statusColor}`}
        >
          {order?.orderStatus || 'Unknown'}
        </span>
        {order.deliveryDate && (
          <p className="text-sm text-gray-500">
            Delivered on: {new Date(order?.orderItems?.[0]?.deliveryDate).toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
};

export default OrderCard
