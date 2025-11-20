import productsReducer, { searchProducts, setCurrentPage, fetchProducts } from '@/redux/slice/productsSlice'

describe('productsSlice 리듀서 테스트', () => {
  const initialState = {
    allProducts: [],
    products: [],
    recently: undefined,
    currentPage: 1,
    totalPages: 1,
    pageSize: 6,
    isLoading: false,
    error: ""
  }

  test('초기 상태 확인', () => {
    expect(productsReducer(undefined, { type: 'unknown' })).toEqual(initialState)
  })

  test('searchProducts 액션에 대해 products 필터링', () => {
    const previousState = {
      ...initialState,
      allProducts: [
        { id: '1', isbn: '123456', title: 'Book 1', subtitle: 'desc1', author: 'Author 1', price: 1000, image: '/k1320393971.jpg', category: 'Cat1', publisher: 'publisher1', description: 'description1', stockStatus: 'in_stock' },
        { id: '2', isbn: '234567', title: 'Book 2', subtitle: 'desc2', author: 'Author 2', price: 2000, image: '/k1320393971.jpg', category: 'Cat2', publisher: 'publisher2', description: 'description1', stockStatus: 'in_stock' },
        { id: '3', isbn: '345678', title: 'Book 3', subtitle: 'desc3', author: 'Author 3', price: 3000, image: '/k1320393971.jpg', category: 'Cat3', publisher: 'publisher3', description: 'description1', stockStatus: 'in_stock' },
        { id: '4', isbn: '456789', title: 'Book 4', subtitle: 'desc4', author: 'Author 4', price: 4000, image: '/k1320393971.jpg', category: 'Cat4', publisher: 'publisher4', description: 'description1', stockStatus: 'in_stock' },
        { id: '11', isbn: '116789', title: 'Book 11', subtitle: 'desc11', author: 'Author 11', price: 4000, image: '/k1320393971.jpg', category: 'Cat11', publisher: 'publisher11', description: 'description11', stockStatus: 'in_stock' },
      ],
    }
    const action = searchProducts('1')
    const nextState = productsReducer(previousState, action)

    expect(nextState.products).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: '1', title: 'Book 1' }),
        expect.objectContaining({ id: '11', title: 'Book 11' }),
      ])
    )
  })

  test('setCurrentPage 액션에 대해 currentPage가 업데이트 됨', () => {
    const action = setCurrentPage(3)
    const nextState = productsReducer(initialState, action)
    expect(nextState.currentPage).toBe(3)
  })

  test('fetchProducts.pending 상태 처리', () => {
    const action = { type: fetchProducts.pending.type }
    const nextState = productsReducer(initialState, action)
    expect(nextState.isLoading).toBe(true)
  })

  test('fetchProducts.fulfilled 상태 처리', () => {
    const payload = [{ id: 1, title: 'Test' }]
    const action = { type: fetchProducts.fulfilled.type, payload }
    const nextState = productsReducer(initialState, action)

    expect(nextState.isLoading).toBe(false)
    expect(nextState.products).toEqual(payload)
    expect(nextState.allProducts).toEqual(payload)
  })

  test('fetchProducts.rejected 상태 처리', () => {
    const error = 'Error occurred'
    const action = { type: fetchProducts.rejected.type, payload: error }
    const nextState = productsReducer(initialState, action)

    expect(nextState.isLoading).toBe(false)
    expect(nextState.error).toBe(error)
  })
})
