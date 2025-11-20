import React from 'react'
import SearchClient from './SearchClient';
import { Suspense } from 'react';
import Loading from '@/component/loading/Loading';


const SearchPage = () => {
  return (
    <Suspense fallback={<Loading/>}>
      <SearchClient />
    </Suspense>
  )
}

export default SearchPage