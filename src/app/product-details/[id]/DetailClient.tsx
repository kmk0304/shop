'use client'

import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { selectAllProducts } from '@/redux/slice/productsSlice'
import { addToRecently } from '@/redux/slice/recentlySlice'
import React, { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const DetailClient = () => {
  const dispatch = useAppDispatch()
  const allProducts = useAppSelector(selectAllProducts)
  const pathname = usePathname()

  const id = pathname.split('/').pop()

  useEffect(() => {
    if (!id) return

    const product = allProducts.find(p => p.id === id)
    if (product) {
      dispatch(addToRecently(product))
    }

  }, [id, allProducts, dispatch])


  return (
    <div className="border-t border-gray-300">DetailPage id: {id}</div>
  )
}

export default DetailClient