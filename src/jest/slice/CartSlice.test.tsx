import cartReducer, {
  loadCart,
  openCart,
  closeCart,
  addToCart,
  decreaseToCart,
  deleteFromCart,
  cartTotalCount,
  cartTotalAmount,
  CLEAR_CART,
} from '@/redux/slice/cartSlice'

const localStorageMock = (() => {
  let store: Record<string, string> = {}

  return {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      store[key] = value.toString()
    }),
    clear: jest.fn(() => {
      store = {}
    }),
  }
})()

Object.defineProperty(window, 'localStorage', { value: localStorageMock })

describe('cartSlice reducer', () => {
  const initialState = {
    cartItems: [],
    cartTotalQuantity: 0,
    cartTotalAmount: 0,
    isOpen: false,
  }

  beforeEach(() => {
    localStorageMock.clear()
    jest.clearAllMocks()
  })

  test('초기 상태 반환', () => {
    expect(cartReducer(undefined, { type: '' })).toEqual(initialState)
  })

  test('loadCart는 localStorage에서 cartItems를 불러온다', () => {
    const fakeItems = [{ id: '1', quantity: 2 }, { id: '2', quantity: 1 }]
    localStorageMock.getItem.mockReturnValueOnce(JSON.stringify(fakeItems))

    const nextState = cartReducer(initialState, loadCart())
    expect(localStorageMock.getItem).toHaveBeenCalledWith('cartItems')
    expect(nextState.cartItems).toEqual(fakeItems)
  })

  test('openCart가 isOpen을 true로 변경', () => {
    const nextState = cartReducer(initialState, openCart())
    expect(nextState.isOpen).toBe(true)
  })

  test('closeCart가 isOpen을 false로 변경', () => {
    const nextState = cartReducer({ ...initialState, isOpen: true }, closeCart())
    expect(nextState.isOpen).toBe(false)
  })

  test('addToCart가 새 아이템 추가', () => {
    const item = { id: '1', name: 'Product 1', price: 1000 }
    const nextState = cartReducer(initialState, addToCart(item))
    expect(nextState.cartItems.length).toBe(1)
    expect(nextState.cartItems[0]).toMatchObject({ ...item, quantity: 1 })
    expect(localStorageMock.setItem).toHaveBeenCalled()
  })

  test('addToCart가 기존 아이템 수량 증가', () => {
    const item = { id: '1', title: 'Book 1', price: 10000, quantity: 2, image: '/k1320393971.jpg' }
    const stateWithItem = { ...initialState, cartItems: [item] }
    const addAction = addToCart({ id: '1', quantity: 3 })
    const nextState = cartReducer(stateWithItem, addAction)
    expect(nextState.cartItems[0].quantity).toBe(5)
  })

  test('decreaseToCart가 수량 감소 (최소 1 유지)', () => {
    const item = { id: '1', title: 'Book 1', price: 10000, quantity: 2, image: '/k1320393971.jpg' }
    const stateWithItem = { ...initialState, cartItems: [item] }
    const nextState = cartReducer(stateWithItem, decreaseToCart({ id: '1' }))
    expect(nextState.cartItems[0].quantity).toBe(1)
  })

  test('decreaseToCart 수량이 1일때 감소하지 않음', () => {
    const item = { id: '1', title: 'Book 1', price: 10000, quantity: 1, image: '/k1320393971.jpg' }
    const stateWithItem = { ...initialState, cartItems: [item] }
    const nextState = cartReducer(stateWithItem, decreaseToCart({ id: '1' }))
    expect(nextState.cartItems[0].quantity).toBe(1)
  })

  test('deleteFromCart가 아이템 삭제', () => {
    const items = [
      { id: '1', title: 'Book 1', price: 10000, quantity: 1, image: '/k1320393971.jpg' },
      { id: '2', title: 'Book 2', price: 15000, quantity: 2, image: '/k1320393971.jpg' },
    ]
    const stateWithItems = { ...initialState, cartItems: items }
    const nextState = cartReducer(stateWithItems, deleteFromCart('1'))
    expect(nextState.cartItems.length).toBe(1)
    expect(nextState.cartItems[0].id).toBe('2')
  })

  test('cartTotalCount가 총 수량 계산', () => {
    const items = [
      { id: '1', title: 'Book 1', price: 10000, quantity: 2, image: '/k1320393971.jpg' },
      { id: '2', title: 'Book 2', price: 15000, quantity: 3, image: '/k1320393971.jpg' },
    ]
    const stateWithItems = { ...initialState, cartItems: items }
    const nextState = cartReducer(stateWithItems, cartTotalCount())
    expect(nextState.cartTotalQuantity).toBe(5)
  })

  test('cartTotalAmount가 총 금액 계산', () => {
    const items = [
      { id: '1', title: 'Book 1', price: 10000, quantity: 2, image: '/k1320393971.jpg' },
      { id: '2', title: 'Book 2', price: 15000, quantity: 3, image: '/k1320393971.jpg' },
    ]
    const stateWithItems = { ...initialState, cartItems: items }
    const nextState = cartReducer(stateWithItems, cartTotalAmount())
    expect(nextState.cartTotalAmount).toBe(65000) // 10000*2 + 15000*3 = 65000
  })

  test('CLEAR_CART가 장바구니 초기화', () => {
    const items = [{ id: '1', title: 'Book 1', price: 10000, quantity: 5, image: '/k1320393971.jpg' }]
    const stateWithItems = { ...initialState, cartItems: items }
    const nextState = cartReducer(stateWithItems, CLEAR_CART())
    expect(nextState.cartItems).toEqual([])
  })
})
