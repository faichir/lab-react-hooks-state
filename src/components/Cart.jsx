import React from 'react'

const Cart = ({cart = [], items, cartItems}) => {
  return (
    <div>
      <h2>Shopping Cart</h2>
      <ul>
        {
        cart.map((item, index) => {
          const name = typeof item ==='string' ? item: item.name

          return <li key={index} > {name} is in yourcart.</li>
        })}
      </ul>
    </div>
  )
}

export default Cart
