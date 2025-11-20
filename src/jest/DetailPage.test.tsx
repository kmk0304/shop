import { render, screen } from '@testing-library/react'
import DetailClient from '@/app/product-details/[id]/DetailClient'
import { usePathname } from 'next/navigation'
import configureStore from 'redux-mock-store'
import { MockStoreEnhanced } from 'redux-mock-store'
import { Provider } from 'react-redux'
import '@testing-library/jest-dom'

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
  usePathname: jest.fn(),
}))

describe('DetailClient', () => {
  let store: MockStoreEnhanced<unknown, object>

  beforeEach(() => {
    store = mockStore({
      productsSlice: {
        allProducts: productsMock,
        currentPage: 1,
        pageSize: 4,
      },
      recentlySlice: { recentItems: [] }
    })
    store.dispatch = jest.fn()
  })

  test('id가 pathname에서 추출되고, addToRecently가 dispatch 된다', () => {
    (usePathname as jest.Mock).mockReturnValue('/product-details/2')

    render(
      <Provider store={store}>
        <DetailClient />
      </Provider>
    )

    expect(screen.getByText(/DetailPage id: 2/)).toBeInTheDocument()
    expect(store.dispatch).toHaveBeenCalledWith(expect.objectContaining({ type: 'recently/addToRecently' }))
  })

  test('id가 없으면 dispatch 호출 안함', () => {
    (usePathname as jest.Mock).mockReturnValue('/product-details/')

    render(
      <Provider store={store}>
        <DetailClient />
      </Provider>
    )

    expect(store.dispatch).not.toHaveBeenCalled()
  })

  test('id가 있어도 해당 상품이 없으면 dispatch 호출 안함', () => {
    (usePathname as jest.Mock).mockReturnValue('/product-details/999')

    render(
      <Provider store={store}>
        <DetailClient />
      </Provider>
    )

    expect(store.dispatch).not.toHaveBeenCalled()
  })
})
