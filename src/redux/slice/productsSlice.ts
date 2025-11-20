import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import type { IProducts } from "@/types"
import { RootState } from "@/redux/store"

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, thunkApi) => {
    try {
      const res = await fetch('/mocks/itemList.json')
      const data = await res.json()
      return data

    } catch {
      return thunkApi.rejectWithValue("Error loading products")
    }
  }
)

const initialState: IProducts = {
  allProducts: [],
  products: [],
  recently: undefined,
  currentPage: 1,
  totalPages: 1,
  pageSize: 6,
  isLoading: false,
  error: ""  
}

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCurrentPage(state, action) {
      state.currentPage = action.payload
    },
    searchProducts(state, action) {
      const search = action.payload
      const searchTerm = (search || '').toLowerCase().replace(/\s+/g, '')

      if (searchTerm.length < 1) return

      const searchList = state.allProducts.filter(product =>
        product.title.toLowerCase().replace(/\s+/g, '').includes(searchTerm)
      )
      state.products = searchList
      state.totalPages = Math.ceil(state.products.length / state.pageSize)
      state.currentPage = 1
    },
    searchProduct(state, action) {
     state.recently = state.allProducts.find(product => product.id === action.payload.id)
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false
        state.allProducts = action.payload
        state.products = action.payload
        state.totalPages = Math.ceil(state.products.length / state.pageSize)
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
  }
})

export const selectAllProducts = (state: RootState) => state.productsSlice.allProducts
export const selectProducts = (state: RootState) => state.productsSlice.products
export const selectCurrentPage = (state: RootState) => state.productsSlice.currentPage
export const selectTotalPages = (state: RootState) => state.productsSlice.totalPages
export const selectRecently = (state: RootState) => state.productsSlice.recently

export const { setCurrentPage, searchProducts, searchProduct } = productsSlice.actions

export default productsSlice.reducer