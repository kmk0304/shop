import { render, screen } from '@testing-library/react'
import Products from '@/component/product/Products'
import { Provider } from 'react-redux'
import * as productsSlice from '@/redux/slice/productsSlice'
import '@testing-library/jest-dom'
import configureMockStore, { MockStoreEnhanced } from 'redux-mock-store'
import * as Thunk from 'redux-thunk'

jest.mock('@/component/product/ProductList', () => {
  const MockProductList = () => <div data-testid="product-list" />
  MockProductList.displayName = 'MockProductList'

  return {
    __esModule: true,
    default: MockProductList,
  }
})

jest.mock('@/component/pagination/MUIPagination', () => {
  const MockPagination = () => <div data-testid="pagination" />
  MockPagination.displayName = 'MockPagination'

  return {
    __esModule: true,
    default: MockPagination,
  }
})

jest.mock('@/redux/slice/productsSlice', () => ({
  __esModule: true,
  ...jest.requireActual('@/redux/slice/productsSlice'),
  searchProducts: jest.fn((searchTerm: string) => ({
    type: 'products/searchProducts',
    payload: searchTerm,
  })),
}))

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const realThunk = (Thunk as any).thunk || (Thunk as any).default || Thunk
const mockStore = configureMockStore([realThunk])

describe('Products 컴포넌트', () => {
  let store: MockStoreEnhanced<unknown, object>

  beforeEach(() => {
    store = mockStore({
      productsSlice: {
        products: [],
        allProducts: [],
        currentPage: 1,
        totalPages: 1,
        pageSize: 6,
        isLoading: false,
        error: '',
      },
    })

    jest.spyOn(store, 'dispatch')
  })

  test('searchTerm이 주어지면 searchProducts 액션을 dispatch 한다', () => {
    render(
      <Provider store={store}>
        <Products searchTerm="test search" />
      </Provider>
    )

    expect(store.dispatch).toHaveBeenCalledWith(productsSlice.searchProducts('test search'))
  })

  test('searchTerm이 없으면 fetchProducts thunk 액션을 dispatch 한다', () => {
    render(
      <Provider store={store}>
        <Products />
      </Provider>
    )

    const actions = store.getActions()
    expect(actions.some((action: { type: string }) => action.type === 'products/fetchProducts/pending')).toBe(true)
  })

  test('ProductList, Pagination 컴포넌트가 렌더링 된다', () => {
    render(
      <Provider store={store}>
        <Products searchTerm="anything" />
      </Provider>
    )

    expect(screen.getByTestId('product-list')).toBeInTheDocument()
    expect(screen.getByTestId('pagination')).toBeInTheDocument()
  })
})
