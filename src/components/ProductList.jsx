import React from 'react'
import ProductCard from './ProductCard'

export const sampleProducts = [
  { id: 1, name: 'Apple', price: '$1.00', category: 'Fruits', inStock: true },
  { id: 2, name: 'Milk', price: '$2.50', category: 'Dairy', inStock: false }
]

const ProductList = ({ products, addToCart }) => {
  const listToShow = products || sampleProducts

  if (listToShow.length === 0) {
    return (
      <div>
        <h2>Available Products</h2>
        <p>No products available</p>
      </div>
    )
  }

  return (
    <div>
      <h2>Available Products</h2>
      {listToShow.map((product) => (
        <ProductCard key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
  )
}
export default ProductList