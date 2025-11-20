'use client'

import React, { useEffect } from 'react'
import { useAppDispatch } from '@/hooks/redux'
import { fetchProducts, searchProducts } from '@/redux/slice/productsSlice'
import Pagination from '../pagination/MUIPagination'
import ProductList from './ProductList'

export interface ProductsProps {
  searchTerm?: string
}

const Products = ({ searchTerm }: ProductsProps) => {
  const dispatch = useAppDispatch()

  useEffect(() => {
    if (searchTerm && searchTerm.trim().length > 0)
      dispatch(searchProducts(searchTerm))
    else
      dispatch(fetchProducts())

  }, [dispatch, searchTerm])

  return (
    <div className='w-full mb-4 md:mb-6'>
      <div className="flex justify-center">
        <ProductList />
      </div>
      <div className="flex justify-center mt-4 md:mt-6">
        <Pagination />
      </div>
    </div>
  )
}

export default Products