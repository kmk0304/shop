import { render, screen, fireEvent } from '@testing-library/react'
import CartOverlay from '@/component/cart/CartOverlay'
import '@testing-library/jest-dom'
import configureStore from 'redux-mock-store'
import { Provider } from 'react-redux'

const mockStore = configureStore([])

describe('CartOverlay Component', () => {
  const emptyStore = mockStore({
    cartSlice: {
      cartItems: [],
      totalAmount: 0,
    },
  })

  const filledStore = mockStore({
    cartSlice: {
      cartItems: [
        { id: '1', title: 'Book 1', price: 10000, quantity: 1, image: '/k1320393971.jpg' },
        { id: '2', title: 'Book 2', price: 15000, quantity: 2, image: '/k1320393971.jpg' },
      ],
      totalAmount: 40000,
    },
  })

  test('장바구니 비었을 때 메시지 노출', () => {
    render(
      <Provider store={emptyStore}>
        <CartOverlay />
      </Provider>
    )
    expect(screen.getByText(/장바구니가 비어있습니다/)).toBeInTheDocument()
    expect(screen.getByText(/상품을 추가해보세요/)).toBeInTheDocument()
  })

  test('장바구니에 아이템 있으면 목록과 총 금액 렌더링', () => {
    render(
      <Provider store={filledStore}>
        <CartOverlay />
      </Provider>
    )
    expect(screen.getByText(/총 금액:/)).toBeInTheDocument()
    expect(screen.findByText(/40,000원/))

    expect(screen.getByRole('button', { name: '주문하기' })).toBeInTheDocument()
  })

  test('닫기 버튼 클릭 시 closeCart 액션 디스패치', () => {
    const store = filledStore
    store.dispatch = jest.fn()

    render(
      <Provider store={filledStore}>
        <CartOverlay />
      </Provider>
    )

    fireEvent.click(screen.getByRole('button', { name: '장바구니 닫기' }))
    expect(store.dispatch).toHaveBeenCalledWith({ type: 'cart/closeCart' })
  })

  test('주문하기 버튼 클릭 시 이벤트 호출', () => {
    render(
      <Provider store={filledStore}>
        <CartOverlay />
      </Provider>
    )

    fireEvent.click(screen.getByRole('button', { name: '주문하기' }))
  })
})
