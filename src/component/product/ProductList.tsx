'use client'

import React from 'react'
import ProductItem from './ProductItem'
import { useAppSelector } from '@/hooks/redux';
import { selectProducts } from '@/redux/slice/productsSlice';

const ProductList = () => {
  const products = useAppSelector(selectProducts)
  const currentPage = useAppSelector(state => state.productsSlice.currentPage)
  const pageSize = useAppSelector(state => state.productsSlice.pageSize)

  const startIndex = (currentPage - 1) * pageSize
  const currentPageProducts = products.slice(startIndex, startIndex + pageSize)

  return (
    <div className='w-full min-h-190'>
      <h1 className='text-[16px] md:text-[20px] font-bold mb-0.5'>도서 목록</h1>
      <h2 className='text-[8px] md:text-[12px] text-gray-700 mb-4' >총 {products.length}권의 도서가 있습니다.</h2>
      {currentPageProducts.length > 0 ? (
        <ul className="min-w-79 sm:min-w-130 md:min-w-158 grid grid-cols-2 sm:grid-cols-3 gap-2">
          {currentPageProducts.map(product => (
            <div key={product.id}>
              <ProductItem product={product} />
            </div>
          ))}
        </ul>
      ) : (
        <div className="h-full min-w-79 sm:min-w-130 md:min-w-158 flex flex-col items-center justify-center text-center text-gray-500 text-sm">
          상품이 없습니다.
        </div>
      )}
    </div >
  )
}

export default ProductList