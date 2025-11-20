'use client'

import React from 'react'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { selectCurrentPage, selectTotalPages, setCurrentPage } from '@/redux/slice/productsSlice'
import { Pagination } from '@mui/material'

const MUIPagination = () => {
  const dispatch = useAppDispatch()
  const currentPage = useAppSelector(selectCurrentPage)
  const totalPages = useAppSelector(selectTotalPages)

  const onPageChange = (event: React.ChangeEvent<unknown>, page: number) => {
    dispatch(setCurrentPage(page))
  };

  return (
    <Pagination
      count={totalPages}
      page={currentPage}
      onChange={onPageChange}
      variant="outlined"
      shape="rounded"
      sx={{
        '& .MuiPaginationItem-root': {
          color: '#000000',
          fontSize: {
            xs: '0.7rem',
            sm: '0.7rem',
            md: '0.8rem',
          },
          width: {
            xs: 28,
            sm: 28,
            md: 30,
          },
          height: {
            xs: 28,
            sm: 28,
            md: 30,
          },
        },
        '& .MuiPaginationItem-root.Mui-selected': {
          backgroundColor: '#2463eb',
          color: '#ffffff',
        },
      }}
    />
  )
}

export default MUIPagination