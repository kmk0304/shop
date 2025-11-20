'use client'

import React from 'react'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import CartItem from './CartItem'
import { addToCart, cartTotalAmount, cartTotalCount, decreaseToCart, deleteFromCart, selectCartItems } from '@/redux/slice/cartSlice'
import { ICartItem } from '@/types'

const CartList = () => {
  const cartItems = useAppSelector(selectCartItems)
  const dispatch = useAppDispatch()

  const updateTotals = () => {
    dispatch(cartTotalCount())
    dispatch(cartTotalAmount())
  }

  const handleIncrease = (item: ICartItem) => {
    dispatch(addToCart({ ...item, quantity: 1 }))
    updateTotals()
  }

  const handleDecrease = (item: ICartItem) => {
    dispatch(decreaseToCart(item))
    updateTotals()
  }

  const handleDelete = (id: string) => {
    dispatch(deleteFromCart(id))
    updateTotals()
  }

  return (
    <ul className="bg-white space-y-2">
      {cartItems.map(product => (
        <CartItem
          key={product.id}
          item={product} 
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onDelete={handleDelete}
          />
      ))}
    </ul>
  )
}

export default CartList