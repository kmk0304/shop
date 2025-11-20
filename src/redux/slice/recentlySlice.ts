import { IRecntlyItem } from "@/types"
import { RootState } from "@/redux/store"
import { createSlice } from "@reduxjs/toolkit"
// import { toast } from "react-toastify"

interface IRecentlyState {
  recentlyItems: IRecntlyItem[]
  cartTotalQuantity: number
  cartTotalAmount: number
  previousURL: string
}

const initialState: IRecentlyState = {
  recentlyItems: [],
  cartTotalQuantity: 0,
  cartTotalAmount: 0,
  previousURL: ""
}

const recentlySlice = createSlice({
  name: 'recently',
  initialState,
  reducers: {
    loadRecently: (state) => {
      if (typeof window !== 'undefined') {
        const storageRecently = localStorage.getItem('recentlyItems')
        state.recentlyItems = storageRecently ? JSON.parse(storageRecently) : []
      }
    },
    addToRecently: (state, action) => {
      const filterItems = state.recentlyItems.filter(
        item => item.id !== action.payload.id
      )

      filterItems.unshift(action.payload)

      if (filterItems.length > 5)
        state.recentlyItems = filterItems.slice(0, 5)
      else
        state.recentlyItems = filterItems

      localStorage.setItem('recentlyItems', JSON.stringify(state.recentlyItems))
    },
  }
})

export const {
  loadRecently,
  addToRecently,
} = recentlySlice.actions

export const selectRecentlyItems = (state: RootState) => state.recentlySlice.recentlyItems

export default recentlySlice.reducer