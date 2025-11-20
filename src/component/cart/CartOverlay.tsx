'use client';

import React, { useEffect } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import { ShoppingCartOutlined } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { cartTotalAmount, closeCart, selectCartItems, selectCartTotalAmount } from '@/redux/slice/cartSlice';
import CartList from './CartList';
import priceFormat from '@/utils/priceFormat';

const CartOverlay = () => {
  const dispatch = useAppDispatch()
  const cartItems = useAppSelector(selectCartItems)
  const totalAmount = useAppSelector(selectCartTotalAmount)

  useEffect(() => {
    dispatch(cartTotalAmount())
  }, [dispatch])

  const handleClick = () => {
    dispatch(closeCart())
  }

  const handleOrder = () => {
    console.log('주문하기 버튼 클릭됨')
  }


  return (
    <div className="fixed inset-0 flex z-50">
      <div
        className="w-1/2 md:w-2/3 bg-black opacity-70 cursor-pointer"
        onClick={handleClick}
      />
      <aside className="w-1/2 md:w-1/3 h-full bg-white flex flex-col cursor-default">
        <header className="flex justify-between items-center p-3 border-b border-gray-200">
          <h2 className="text-lg font-semibold">장바구니({cartItems.length})</h2>
          <button onClick={handleClick} aria-label="장바구니 닫기" className="text-gray-600 hover:text-gray-800 cursor-pointer">
            <CloseIcon />
          </button>
        </header>

        {cartItems.length === 0 ? (
          <section className="flex-1 flex flex-col items-center p-4 mt-12">
            <ShoppingCartOutlined
              className="text-gray-300 mb-4"
              sx={{ fontSize: 64 }}
            />
            <h3 className="text-[12px] font-bold md:text-lg mb-2">
              장바구니가 비어있습니다
            </h3>
            <p className="text-[10px] text-gray-500 md:text-sm">
              상품을 추가해보세요
            </p>
          </section>
        ) : (
          <>
            <section className="flex-1 p-2 overflow-y-auto">
              <CartList />
            </section>

            <hr className="border-t border-gray-300" />

            <div className="flex justify-between items-center px-2 md:px-4 py-1.5 md:py-3">
              <span className="text-sm md:text-lg font-bold">총 금액:</span>
              <span className="text-sm md:text-lg text-blue-500 font-bold ">
                {priceFormat(totalAmount)}원
              </span>
            </div>

            <div className="p-4">
              <button
                className="w-full md:text-lg py-1.5 md:py-3 rounded bg-blue-600 hover:bg-blue-700 text-md text-white cursor-pointer"
                onClick={handleOrder} >
                주문하기
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};


export default CartOverlay;
