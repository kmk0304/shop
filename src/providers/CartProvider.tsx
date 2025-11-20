'use client'

import React, { useEffect } from 'react'
import { cartTotalCount, loadCart } from '@/redux/slice/cartSlice'
import { useAppDispatch } from '@/hooks/redux'

const CartPorvider = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(loadCart())
    dispatch(cartTotalCount())
  }, [dispatch])

  return <>{children}</>
}

export default CartPorvider
