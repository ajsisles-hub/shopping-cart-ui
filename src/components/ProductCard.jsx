import React from 'react'
import ProductList from './ProductList'
import { useCart } from '../context/CartContext'

const ProductCard = ({ product }) => {

  const { addToCart } = useCart();
  return (
    <div
      className='bg-white rounded-lg shadow p-4 flex flex-col'>
      <img
        src={product.image}
        alt={product.name}
        className='h-40 w-full object-cover rounded mb-4'
      />
      {/* Added product details so you can actually see the text/styles */}
      <h2 className="text-xl font-semibold">{product.name}</h2>
      <p className="text-gray-600">${product.price}</p>
      <p className="text-gray text-sm">{product.description}</p>

      <button onClick={() => addToCart(product)}
        className="bg-blue-600 text-white mt-3 px-4 py-2 
      rounded transition">
        Add to Cart
      </button>

    </div>



  )
}

export default ProductCard