import React from 'react'
import Image from 'next/image';
import priceFormat from '@/utils/priceFormat';
import CartButton from '../cart/CartButton';
import { IProduct } from '@/types';
import { useRouter } from 'next/navigation';

interface IProductItemProps {
  product: IProduct
}

const ProductItem = ({ product }: IProductItemProps) => {
  const isOutOfStock = product.stockStatus === 'out_of_stock';
  const isRestockingSoon = product.stockStatus === 'restocking_soon';

  const router = useRouter();

  const onClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    router.push(`/product-details/${product.id}`);
  };

  return (
    <div style={{ backgroundColor: '#ffffff' }}
      className="w-42 md:w-52 h-80 md:h-100 flex flex-col border border-gray-300 rounded-[5px] shadow-sm">
      {/* 상품 이미지 */}
      <div className="h-2/3 relative block bg-gray-200 rounded-t-[5px] overflow-hidden">
        <div onClick={onClick} style={{ cursor: 'pointer' }}>
          <Image
            src={product.image}
            alt={product.title}
            width={200}
            height={380}
            loading="lazy"
            unoptimized={true}
            className="w-full" />

          {isOutOfStock && (
            <span className="absolute top-1 left-1 bg-red-600 px-1 py-0.5 rounded text-[7px] font-semibold text-white ">
              품절
            </span>
          )}
          {isRestockingSoon && !isOutOfStock && (
            <span className="absolute top-1 left-1 bg-yellow-400 px-1 py-0.5 rounded text-[7px] font-semibold ">
              재입고 예정
            </span>
          )}
        </div>
      </div>
      {/* 텍스트 정보 */}
      <div className="flex flex-col px-1 md:px-2 md:px-2 py-1">
        <div className='flex'>
          <div className="inline-block rounded-full px-1 md:px-1.5 py-0.5 md:py-0.5 mb-[0.5px] md:mb-[1px]
            bg-blue-100 text-blue-800 text-[5px] md:text-[7px] select-none ">
            {product.category}
          </div>
        </div>

        <h2 className="text-[9px] md:text-[11px] font-bold mb-[0.5px] md:mb-[1px] truncate">
          {product.title}
        </h2>

        <p className="text-[8px] md:text-[9px] text-gray-500 mb-[0.5px] md:mb-[1px] truncate">
          저자: {product.author}
        </p>

        {/* 출판사*/}
        <p className="text-[8px] md:text-[9px] text-gray-500 mb-[2px] md:mb-[4px] truncate">
          출판사: {product.publisher}
        </p>

        {/* 책 설명 */}
        <p className="text-[8px] md:text-[9px] text-gray-700 mb-[2px] md:mb-[4px] line-clamp-2">
          {product.description}
        </p>

        {/* 가격 및 장바구니 버튼 */}
        <div className="flex justify-between items-center">
          <span className="text-[10px] md:text-[12px] font-bold">
            {priceFormat(product.price)}원
          </span>
          <CartButton product={product} disabled={isOutOfStock} />
        </div>
      </div>
    </div>
  );
}

export default ProductItem