'use client'

import React, { useEffect, useState } from 'react'
import SearchIcon from '@mui/icons-material/Search';
import { useRouter, useSearchParams } from 'next/navigation';


const Search = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const searchTerm = searchParams.get('q') ?? '';
  const [input, setInput] = useState(searchTerm)

  useEffect(() => {
    setInput(searchTerm)
  }, [searchTerm])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInput(event.target.value)
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  };

  const handleSearch = () => {
    if (input && input.length > 0) 
      router.push(`/search?q=${input}`)
    };

  return (
    <div className="w-full flex items-center px-3 py-1 border border-gray-300 rounded-md ">
      <SearchIcon className="text-gray-500" />
      <input
        type="text"
        placeholder="상품을 검색해보세요"
        className="flex-grow px-2 py-1 border-none focus:outline-none text-xs"
        onChange={handleChange}
        value={input}
        onKeyDown={handleKeyDown}
      />
      {/* 디자인에는 없으나 기능 요구 사항에 있어 구현 */}
      <button
        className=" px-2 py-1 ml-1 bg-blue-600 hover:bg-blue-700 rounded text-[10px] text-white cursor-pointer"
        onClick={handleSearch} >
        검색
      </button>
    </div>
  );
}

export default Search