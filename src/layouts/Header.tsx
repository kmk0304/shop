'use client'

import React, { Suspense } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { isCartOpen, openCart, selectCartItems } from '@/redux/slice/cartSlice';
import CartOverlay from '@/component/cart/CartOverlay';
import Search from '@/component/search/Search';
import { ShoppingCartOutlined } from '@mui/icons-material';
import Loading from '@/component/loading/Loading';

const Header = () => {
  const cartItems = useAppSelector(selectCartItems)
  const isOpen = useAppSelector(isCartOpen)
  const dispatch = useAppDispatch()


  const handleClick = () => {
    dispatch(openCart())
  }
  return (
    <header className="h-13 max-w-7xl mx-auto flex items-center justify-between py-3 px-10 bg-white">
      <div className="flex-1" />
      <div className="md:w-full h-8 max-w-sm flex justify-center">
        <Suspense fallback={<Loading/>}>
          <Search />
        </Suspense>
      </div>
      <div className="flex-1 flex ml-15 md:ml-30">
        <div className="relative text-gray-700">
          <button
            onClick={handleClick}
            className="cursor-pointer"
            aria-label="장바구니" >
            <ShoppingCartOutlined fontSize="small" />
          </button>
          {cartItems.length > 0 && (
            <span className="w-4 h-4 absolute -top-2 -right-2 flex items-center justify-center rounded-full bg-red-600 text-[10px] text-white">
              {cartItems.length}
            </span>
          )}
          {isOpen && <CartOverlay />}
        </div>
      </div>
    </header>

  );
}

export default Header