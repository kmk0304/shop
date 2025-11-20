import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import configureStore from 'redux-mock-store'
import ProductList from '@/component/product/ProductList'
import '@testing-library/jest-dom'
import { MockStoreEnhanced } from 'redux-mock-store'

const productsMock = [
  { id: '1', isbn: '123456', title: 'Book 1', subtitle: 'desc1', author: 'Author 1', price: 1000, image: '/k1320393971.jpg', category: 'Cat1', publisher: 'publisher1', description: 'description1', stockStatus: 'in_stock' },
  { id: '2', isbn: '234567', title: 'Book 2', subtitle: 'desc2', author: 'Author 2', price: 2000, image: '/k1320393971.jpg', category: 'Cat2', publisher: 'publisher2', description: 'description1', stockStatus: 'in_stock' },
  { id: '3', isbn: '345678', title: 'Book 3', subtitle: 'desc3', author: 'Author 3', price: 3000, image: '/k1320393971.jpg', category: 'Cat3', publisher: 'publisher3', description: 'description1', stockStatus: 'in_stock' },
  { id: '4', isbn: '456789', title: 'Book 4', subtitle: 'desc4', author: 'Author 4', price: 4000, image: '/k1320393971.jpg', category: 'Cat4', publisher: 'publisher4', description: 'description1', stockStatus: 'in_stock' },
  { id: '5', isbn: '567890', title: 'Book 5', subtitle: 'desc5', author: 'Author 5', price: 5000, image: '/k1320393971.jpg', category: 'Cat5', publisher: 'publisher5', description: 'description1', stockStatus: 'in_stock' },
  { id: '6', isbn: '678901', title: 'Book 6', subtitle: 'desc6', author: 'Author 6', price: 6000, image: '/k1320393971.jpg', category: 'Cat6', publisher: 'publisher6', description: 'description1', stockStatus: 'in_stock' },
  { id: '7', isbn: '789012', title: 'Book 7', subtitle: 'desc7', author: 'Author 7', price: 7000, image: '/k1320393971.jpg', category: 'Cat7', publisher: 'publisher7', description: 'description1', stockStatus: 'in_stock' },
]

const mockStore = configureStore([])

jest.mock('next/navigation', () => ({
  useRouter: jest.fn()
}))


describe('ProductList Component', () => {
  let store: MockStoreEnhanced<unknown, object>

  beforeEach(() => {
    store = mockStore({
      productsSlice: {
        products: productsMock,
        currentPage: 1,
        pageSize: 4,
      },
      cartSlice: { cartItems: [] },
      recentlySlice: { recentItems: [] },
    })
  })

  test('총 상품 개수가 화면에 노출된다', () => {
    render(
      <Provider store={store}>
        <ProductList />
      </Provider>
    )
    expect(screen.getByText(/총 7권의 도서가 있습니다./)).toBeInTheDocument()
  })

  test('상품 목록이 렌더링 된다', () => {
    render(
      <Provider store={store}>
        <ProductList />
      </Provider>
    )

  })

  test('페이지 1일 때 첫 4권이 보여진다', () => {
    render(
      <Provider store={store}>
        <ProductList />
      </Provider>
    )

    expect(screen.getByText('Book 1')).toBeInTheDocument()
    expect(screen.getByText('Book 4')).toBeInTheDocument()
    expect(screen.queryByText('Book 5')).not.toBeInTheDocument()
  })

  test('페이지 2일 때 7번째 책이 첫 번째로 보여진다', () => {
    const store = mockStore({
      productsSlice: {
        products: productsMock,
        currentPage: 2,
        pageSize: 4,
      },
      cartSlice: { cartItems: [] },
      recentlySlice: { recentItems: [] },
    })

    render(
      <Provider store={store}>
        <ProductList />
      </Provider>
    )

    expect(screen.getByText('Book 5')).toBeInTheDocument()
    expect(screen.queryByText('Book 1')).not.toBeInTheDocument()
  })
})
