import React from 'react'
import './ProductCard.css'
import { useNavigate } from 'react-router-dom'

const ProductCard = ({product}) => {

  const navigate = useNavigate();
  
  return (
    <div onClick={() => navigate(`/product/${product.id}`)} className='productCard w-[15rem] m-3 transition-all cursor-pointer'>
      <div className='h-[20rem] overflow-hidden rounded-t-lg'>
        <img className='h-full w-full object-cover object-left-top' src={product.imageUrl} alt={product.title} />
      </div>
      <div className="textPart p-4 w-full">
        <h3 className="text-lg font-bold text-gray-900 overflow-hidden text-ellipsis whitespace-nowrap">
          {product.brand}
        </h3>
        <p className="mt-1 text-sm text-gray-700 overflow-hidden text-ellipsis whitespace-nowrap">
          {product.title}x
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
  )
}

export default ProductCard
