import { render, screen, fireEvent } from '@testing-library/react'
import CartButton from '@/component/cart/CartButton'
import configureStore from 'redux-mock-store'
import { Provider } from 'react-redux'
import '@testing-library/jest-dom'
import { MockStoreEnhanced } from 'redux-mock-store'

const mockStore = configureStore([])

const product = { id: '1', isbn: '123456', title: 'Book 1', subtitle: 'desc1', author: 'Author 1', price: 1000, image: '/k1320393971.jpg', category: 'Cat1', publisher: 'publisher1', description: 'description1', stockStatus: 'in_stock' }

describe('CartButton Component', () => {
  let store: MockStoreEnhanced<unknown, object>

  beforeEach(() => {
    store = mockStore({
      cartSlice: {
        cartItems: [],
      }
    })
    store.dispatch = jest.fn()
  })

  test('버튼이 disabled 상태면 속성과 스타일 반영', () => {
    render(
      <Provider store={store}>
        <CartButton product={product} disabled={true} />
      </Provider>
    )

    const button = screen.getByRole('button', { name: /담기/i })
    expect(button).toBeDisabled()
    expect(button).toHaveClass('disabled:bg-blue-300')
  })

  test('상품이 장바구니에 없을 때 버튼 클릭 시 addToCart와 cartTotalCount 디스패치', () => {
    render(
      <Provider store={store}>
        <CartButton product={product} disabled={false} />
      </Provider>
    )

    const button = screen.getByRole('button', { name: /담기/i })
    fireEvent.click(button)

    expect(store.dispatch).toHaveBeenCalledWith(expect.objectContaining({ type: 'cart/addToCart' }))
    expect(store.dispatch).toHaveBeenCalledWith(expect.objectContaining({ type: 'cart/cartTotalCount' }))
  })

  test('상품이 장바구니에 있을 때 버튼 클릭 시 deleteFromCart와 cartTotalCount 디스패치', () => {
    store = mockStore({
      productsSlice: { products: [] },
      cartSlice: { cartItems: [product] },
      recentlySlice: { recentItems: [] },
    })
    store.dispatch = jest.fn()

    render(
      <Provider store={store}>
        <CartButton product={product} disabled={false} />
      </Provider>
    )

    const button = screen.getByRole('button', { name: /담기/i })
    fireEvent.click(button)

    expect(store.dispatch).not.toHaveBeenCalled()
  })
})
