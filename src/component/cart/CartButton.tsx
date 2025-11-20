'use client'

import React from 'react'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { addToCart, cartTotalCount, deleteFromCart, selectCartItems } from '@/redux/slice/cartSlice'
import { IProduct } from '@/types'
import { productToCartItem } from '@/utils/productConverters'
import { ShoppingCartOutlined } from '@mui/icons-material'

export interface CartButtonProps {
  product: IProduct
  disabled: boolean
}

const CartButton = ({ product, disabled }: CartButtonProps) => {
  const dispatch = useAppDispatch()
  const cartItems = useAppSelector(selectCartItems)

  const isInCart  = cartItems.some(item => item.id === product.id)

  const handleClick = () => {
    if (isInCart)
      dispatch(deleteFromCart(product.id))
    else
      dispatch(addToCart(productToCartItem(product, 1)))

    dispatch(cartTotalCount())
  }

  return (
    <button
      type="button"
      onClick={() => {
        if (!isInCart) {
          handleClick()
        }
      }}
      disabled={disabled}
      style={{ borderRadius: 7}}
      className={`flex items-center space-x-1 md:space-x-2 px-2 md:px-2 py-1 md:py-1 bg-blue-600 disabled:bg-blue-300 hover:bg-blue-700 
      disabled:cursor-not-allowed cursor-pointer text-white text-[7px] md:text-[9px]`}>
      <ShoppingCartOutlined fontSize="inherit" />
      <span>담기</span>
    </button>
  );
}

export default CartButton