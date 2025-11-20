import productsReducer from '@/redux/slice/productsSlice'
import cartReducer from '@/redux/slice/cartSlice'
import recentlyReducer from '@/redux/slice/recentlySlice'
import {
  combineReducers,
  configureStore
} from '@reduxjs/toolkit'

export const rootReducer = combineReducers({
  productsSlice: productsReducer,
  cartSlice: cartReducer,
  recentlySlice:recentlyReducer,
})

const store = configureStore({
  reducer: rootReducer
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store

