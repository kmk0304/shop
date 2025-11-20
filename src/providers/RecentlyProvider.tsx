'use client'

import React, { useEffect } from 'react'
import { useAppDispatch } from '@/hooks/redux'
import { loadRecently } from '@/redux/slice/recentlySlice'

const RecentlyProvider = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(loadRecently())
  }, [dispatch])

  return <>{children}</>
}

export default RecentlyProvider
