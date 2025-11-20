import { render, screen, fireEvent } from '@testing-library/react'
import CartList from '@/component/cart/CartList'
import configureStore from 'redux-mock-store'
import { Provider } from 'react-redux'
import '@testing-library/jest-dom'
import { MockStoreEnhanced } from 'redux-mock-store'
import { CartItemProps } from '@/component/cart/CartItem'


const mockStore = configureStore([])

jest.mock('@/component/cart/CartItem', () => {
  const CartItem = (props: CartItemProps) => (
    <li>
      <span>{props.item.title}</span>
      <button onClick={() => props.onIncrease(props.item)}>증가</button>
      <button onClick={() => props.onDecrease(props.item)}>감소</button>
      <button onClick={() => props.onDelete(props.item.id)}>삭제</button>
    </li>
  )
  CartItem.displayName = 'MockCartItem'
  return CartItem
})

const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString()
    },
    clear: () => {
      store = {}
    },
  }
})()

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

describe('CartList Component', () => {
  let store: MockStoreEnhanced<unknown, object>

  const renderWithProvider = () =>
    render(
      <Provider store={store}>
        <CartList />
      </Provider>
    )

  beforeEach(() => {
    window.localStorage.clear()
    window.localStorage.setItem(
      'cartItems',
      JSON.stringify([
        { id: '1', title: 'Book 1', price: 10000, quantity: 1, image: '/k1320393971.jpg' },
        { id: '2', title: 'Book 2', price: 15000, quantity: 2, image: '/k1320393971.jpg' },
      ])
    )

    store = mockStore({
      cartSlice: {
        cartItems: JSON.parse(window.localStorage.getItem('cartItems') || '[]'),
      },
    })
    store.dispatch = jest.fn()
  })

  test('장바구니 아이템이 잘 렌더링 된다', () => {
    renderWithProvider()

    expect(screen.getByText('Book 1')).toBeInTheDocument()
    expect(screen.getByText('Book 2')).toBeInTheDocument()
  })

  test('증가 버튼 클릭 시 addToCart 및 총 수량/금액 액션 디스패치', () => {
    renderWithProvider()

    fireEvent.click(screen.getAllByText('증가')[0])
    expect(store.dispatch).toHaveBeenCalledWith({
      type: 'cart/addToCart',
      payload: expect.objectContaining({ id: '1', quantity: 1 }),
    })
    expect(store.dispatch).toHaveBeenCalledWith({ type: 'cart/cartTotalCount' })
    expect(store.dispatch).toHaveBeenCalledWith({ type: 'cart/cartTotalAmount' })
  })

  test('감소 버튼 클릭 시 decreaseToCart 및 총 수량/금액 액션 디스패치', () => {
    renderWithProvider()

    fireEvent.click(screen.getAllByText('감소')[0])
    expect(store.dispatch).toHaveBeenCalledWith({
      type: 'cart/decreaseToCart',
      payload: expect.objectContaining({ id: '1' }),
    })
    expect(store.dispatch).toHaveBeenCalledWith({ type: 'cart/cartTotalCount' })
    expect(store.dispatch).toHaveBeenCalledWith({ type: 'cart/cartTotalAmount' })
  })

  test('삭제 버튼 클릭 시 deleteFromCart 및 총 수량/금액 액션 디스패치', () => {
    renderWithProvider()

    fireEvent.click(screen.getAllByText('삭제')[0])
    expect(store.dispatch).toHaveBeenCalledWith({
      type: 'cart/deleteFromCart',
      payload: '1',
    })
    expect(store.dispatch).toHaveBeenCalledWith({ type: 'cart/cartTotalCount' })
    expect(store.dispatch).toHaveBeenCalledWith({ type: 'cart/cartTotalAmount' })
  })
})