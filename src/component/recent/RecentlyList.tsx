'use client'

import React from 'react'
import { useAppSelector } from '@/hooks/redux'
import { selectRecentlyItems } from '@/redux/slice/recentlySlice'
import RecentlyItem from './RecentlyItem'

const RecentlyList = () => {
  const recentlyItems = useAppSelector(selectRecentlyItems)

  return (
    <div className='h-full'>
      {recentlyItems.length > 0 ? (
        <ul>
          {recentlyItems.map(item => (
            <RecentlyItem key={item.id} item={item} />
          ))}
        </ul>
      ) : (
        <div className="h-full flex items-center justify-center text-[8px] md:text-[10px] text-gray-500 text-center">
          최근 본 상품 <br /> 없음
        </div>
      )}
    </div>
  )
}

export default RecentlyList