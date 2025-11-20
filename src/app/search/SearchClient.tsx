'use client'

import React from 'react'
import Products from '@/component/product/Products'
import { useSearchParams } from 'next/navigation'

const SearchClient = () => {
  const searchParams = useSearchParams();
  const searchTerm = searchParams.get('q') ?? ''

  return (
    <div className="border-t border-gray-300 bg-gray-100">
      <div className="max-w-[380px] sm:max-w-[560px] md:max-w-[680px] flex gap-2 mx-auto p-4">
        <Products searchTerm={searchTerm} />
      </div>
    </div>
  )
}

export default SearchClient