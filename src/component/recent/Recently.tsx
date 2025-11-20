import React from 'react'
import RecentlyList from './RecentlyList'

const Recently = () => {
  return (
    <div className='h-full'>
      <div className="flex justify-center mb-1 md:px-1 text-[9px] md:text-[10.5px] ">
        최근 본 상품
      </div>
      <RecentlyList />
    </div>
  )
}

export default Recently