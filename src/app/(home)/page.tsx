import React from 'react'
import Products from '@/component/product/Products'
import Recently from '@/component/recent/Recently'

const HomePage = () => {
  return (
    <div className="border-t border-gray-300 bg-gray-100">
      <div className="flex justify-between">
        <div className="flex gap-2 mx-auto p-4">
          <Products />
          <div className="w-18 md:w-20 lg:w-20 h-[323px] md:h-[405px] lg:h-[405px] bg-white rounded p-1 mt-14 md:mt-16 lg:mt-16 shadow-sm">
            <Recently />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage