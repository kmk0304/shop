import { ICartItem } from "@/types"
import { RootState } from "@/redux/store"
import { createSlice } from "@reduxjs/toolkit"
// import { toast } from "react-toastify"

interface ICartState {
  cartItems: ICartItem[]
  cartTotalQuantity: number
  cartTotalAmount: number
  isOpen: boolean
}

const initialState: ICartState = {
  cartItems: [],
  cartTotalQuantity: 0,
  cartTotalAmount: 0,
  isOpen: false
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    loadCart: (state) => {
      if (typeof window !== 'undefined') {
        const storageCart = localStorage.getItem('cartItems')
        state.cartItems = storageCart ? JSON.parse(storageCart) : []
      }
    },
    openCart(state) {
      state.isOpen = true
    },
    closeCart(state) {
      state.isOpen = false
    },
    addToCart: (state, action) => {
      const productIndex = state.cartItems.findIndex(
        item => item.id === action.payload.id
      )

      const increaseCount = action.payload.quantity ? action.payload.quantity : 1

      if (productIndex >= 0) {
        state.cartItems[productIndex].quantity += increaseCount
        // toast.success(`${action.payload.name} 상품이 하나 추가되었습니다.`)
      } else {
        const tmpProduct = { ...action.payload, quantity: increaseCount }
        state.cartItems.push(tmpProduct)
        // toast.success(`${action.payload.name} 상품이 추가되었습니다.`)
      }

      localStorage.setItem('cartItems', JSON.stringify(state.cartItems))
    },
    decreaseToCart: (state, action) => {
      const productIndex = state.cartItems.findIndex(
        item => item.id === action.payload.id
      )

      if (state.cartItems[productIndex].quantity > 1) {
        state.cartItems[productIndex].quantity -= 1
      }

      localStorage.setItem('cartItems', JSON.stringify(state.cartItems))
    },
    deleteFromCart: (state, action) =>{
      state.cartItems = state.cartItems.filter(item => item.id !== action.payload)
      // toast.success(`${action.payload.name}이 장바구니에서 삭제되었습니다.`)
      
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems))
    },
    cartTotalCount: (state) => {
      const array: number[] = []
      state.cartItems.forEach(item => {
        const { quantity } = item

        array.push(quantity)
      })

      const totalQuantity = array.reduce((a, b) => {
        return a + b
      }, 0)

      state.cartTotalQuantity = totalQuantity
    },
    cartTotalAmount: (state) => {
      const array: number[] = []

      state.cartItems.map( item => {
        const { price, quantity } = item

        const cartItemAmount = price * quantity
        return array.push(cartItemAmount)
      })

      const totalAmount = array.reduce((a, b) => {
        return a + b
      }, 0)

      state.cartTotalAmount = totalAmount
    },
    CLEAR_CART: (state) => {
      state.cartItems = []
      // toast.success('장바구니가 비었습니다.')

      localStorage.setItem('cartItems', JSON.stringify(state.cartItems))
    }
  }
})

export const {
  loadCart,
  openCart, 
  closeCart,
  addToCart,
  decreaseToCart,
  deleteFromCart,
  cartTotalCount,
  cartTotalAmount,
  CLEAR_CART
} = cartSlice.actions

export const selectCartItems = (state: RootState) => state.cartSlice.cartItems
export const selectCartTotalQuantity = (state: RootState) => state.cartSlice.cartTotalQuantity
export const selectCartTotalAmount = (state: RootState) => state.cartSlice.cartTotalAmount
export const isCartOpen = (state: RootState) => state.cartSlice.isOpen

export default cartSlice.reducer