import React from 'react'
import Image from 'next/image';
import { IRecntlyItem } from '@/types'


export interface RecentlyItemProps {
  item: IRecntlyItem
}

const RecentlyItem = ({ item }: RecentlyItemProps) => {
  return (
    <div>
      <div className="relative w-14 h-14 md:w-18 md:h-18 lg:w-18 lg:h-18 mb-1 rounded-[5px] bg-gray-200 shadow-sm overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          width={42}
          height={42}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex justify-center items-end text-[10px]">
          {item.id}
        </div>
      </div>
    </div>
  )
}

export default RecentlyItem