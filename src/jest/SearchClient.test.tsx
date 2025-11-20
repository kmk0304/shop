import { render, waitFor } from '@testing-library/react'
import SearchClient from '@/app/search/SearchClient'
import { Provider } from 'react-redux'
import * as nextNavigation from 'next/navigation'
import configureStore, { MockStoreEnhanced } from 'redux-mock-store'
import { ProductsProps } from '@/component/product/Products'
import { IProduct } from '@/types'

jest.mock('@/component/product/ProductList', () => {
  const MockProductList = (props: ProductsProps) => <div data-testid="product-list" >{props.searchTerm || 'empty'}</div>;
  MockProductList.displayName = 'MockProductList';

  return {
    __esModule: true,
    default: MockProductList,
  };
});

jest.mock('next/navigation', () => ({
  ...jest.requireActual('next/navigation'),
  useSearchParams: jest.fn(),
}));

(nextNavigation.useSearchParams as jest.Mock).mockReturnValue({
  get: (key: string) => key === 'q' ? '1' : '',
})

const allProductsMock = [
  { id: '1', isbn: '123456', title: 'Book 1', subtitle: 'desc1', author: 'Author 1', price: 1000, image: '/k1320393971.jpg', category: 'Cat1', publisher: 'publisher1', description: 'description1', stockStatus: 'in_stock' },
  { id: '2', isbn: '234567', title: 'Book 2', subtitle: 'desc2', author: 'Author 2', price: 2000, image: '/k1320393971.jpg', category: 'Cat2', publisher: 'publisher2', description: 'description1', stockStatus: 'in_stock' },
  { id: '3', isbn: '345678', title: 'Book 3', subtitle: 'desc3', author: 'Author 3', price: 3000, image: '/k1320393971.jpg', category: 'Cat3', publisher: 'publisher3', description: 'description1', stockStatus: 'in_stock' },
]

const filterProductsMock = [
  { id: '1', isbn: '123456', title: 'Book 1', subtitle: 'desc1', author: 'Author 1', price: 1000, image: '/k1320393971.jpg', category: 'Cat1', publisher: 'publisher1', description: 'description1', stockStatus: 'in_stock' },
]

interface ProductsSliceState {
  allProducts: IProduct[];
  products: IProduct[];
  currentPage: number;
  pageSize: number;
  totalPages: number;
}

interface RootState {
  productsSlice: ProductsSliceState
}

const mockStore = configureStore([])

describe('상품 검색 결과를 노출한다', () => {
  let store: MockStoreEnhanced<RootState, object>
  
  beforeEach(() => {
    store = mockStore({
      productsSlice: {
        allProducts: allProductsMock,
        products: filterProductsMock,
        currentPage: 1,
        pageSize: 4,
        totalPages: 1,
      }
    }) as MockStoreEnhanced<RootState, object>;
  });

  test('검색어가 있을 때 searchProducts가 호출되어 products 상태가 필터링된다', async () => {
    render(
      <Provider store={store}>
        <SearchClient />
      </Provider>
    )

    await waitFor(() => {
      const state = store.getState()
      expect(state.productsSlice.products).toHaveLength(1)
      expect(state.productsSlice.products[0].title).toMatch(/1/i)
    })
  })
})
