import React from 'react'
import Image from 'next/image';
import DeleteOutlined from '@mui/icons-material/DeleteOutlined';
import priceFormat from '@/utils/priceFormat'
import { ICartItem } from '@/types'

export interface CartItemProps {
  item: ICartItem
  onIncrease: (item: ICartItem) => void
  onDecrease: (item: ICartItem) => void
  onDelete: (id: string) => void
}

const CartItem = ({ item, onIncrease, onDecrease, onDelete }: CartItemProps) => {
  return (
    <div style={{ borderRadius: 15, backgroundColor: '#f9fafb' }}
      className="flex items-center p-2 relative"
    >
      <div className="w-20 h-20 bg-gray-200 object-cover rounded-[7px] overflow-hidden">
        <Image src={item.image} alt={item.title} width={80} height={80} />
      </div>
      <div className="flex flex-col flex-grow ml-4">
        <span className="text-sm font-semibold mb-0.5">{item.title}</span>
        <span className="text-sm text-gray-500 "> {priceFormat(item.price * item.quantity)}원 </span>
        <div className="flex items-center mt-2">
          <button
            className="h-6 md:h-8 w-6 md:w-8 text-sm md:text-2xl flex items-center justify-center p-1 border rounded hover:bg-gray-100 cursor-pointer"
            onClick={() => onDecrease?.(item)}
            aria-label={`/decrease/${item.id}`} >
            -
          </button>
          <span className="mx-2 md:mx-3 font-medium">{item.quantity}</span>
          <button
            className="h-6 md:h-8 w-6 md:w-8 text-sm md:text-2xl flex items-center justify-center p-1 border rounded hover:bg-gray-100 cursor-pointer "
            onClick={() => onIncrease?.(item)}
            aria-label={`/increase/${item.id}`}
          >
            +
          </button>
        </div>
      </div>

      <button
        className="absolute bottom-2 right-2 md:bottom-4 md:right-4 text-red-600 hover:text-red-800 cursor-pointer"
        onClick={() => onDelete?.(item.id)}
        aria-label={`/delete/${item.id}`}
      >
        <DeleteOutlined />
      </button>
    </div>
  );
}

export default CartItem