import React from 'react'

const orderStatusOptions = [
  { label: 'PLACED', value: 'placed' },
  { label: 'CONFIRMED', value: 'confirmed' },
  { label: 'SHIPPED', value: 'shipped' },
  { label: 'DELIVERED', value: 'delivered' },
];

const OrderFilter = ({ selectedStatus, onStatusChange }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 lg:sticky lg:top-8 h-fit">
      <h1 className="font-bold text-xl mb-6">Filter</h1>
      <div className="space-y-4">   
        <h2 className="uppercase font-semibold text-gray-700">Order Status</h2>
        {orderStatusOptions.map((option) => (
          <div key={option.value} className="flex items-center">
            <input
              id={option.value}
              name="order-status"
              type="checkbox"
              checked={selectedStatus.includes(option.value)}
              onChange={() => onStatusChange(option.value)}
              className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor={option.value} className="ml-3 text-sm text-gray-600">
              {option.label}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};
export default OrderFilter
