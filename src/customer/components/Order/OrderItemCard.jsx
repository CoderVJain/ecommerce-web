import React from 'react'

const OrderItemCard = ({ item }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 flex items-start space-x-6">
      <div className="flex-shrink-0">
        <img
          className="w-24 h-24 rounded-lg object-cover"
          src={item.imageUrl}
          alt={item.productName}
        />
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {item.productName}
        </h3>
        <div className="flex items-center space-x-2 text-xs font-medium mb-2">
          <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
            Color: {item.color}
          </span>
          <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
            Size: {item.size}
          </span>
        </div>
        <p className="text-sm text-gray-600 mb-2">Seller: {item.seller}</p>
        <p className="text-lg font-bold text-gray-900">
          ₹{item.price.toFixed(0)}
        </p>
      </div>
      <div className="flex flex-col justify-between items-end h-full">
        <a href="#" className="flex items-center text-purple-600 hover:text-purple-800 text-sm font-medium">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 mr-1"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 1.25l2.678 5.438 6.012.873-4.352 4.244 1.026 6.01L10 16.75l-5.364 2.825 1.026-6.01-4.352-4.244 6.012-.873L10 1.25z"
              clipRule="evenodd"
            />
          </svg>
          Rate & Review Product
        </a>
      </div>
    </div>
  );
};

export default OrderItemCard
