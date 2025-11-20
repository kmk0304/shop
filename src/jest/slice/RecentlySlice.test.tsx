import recentlyReducer, {
  loadRecently,
  addToRecently,
} from '@/redux/slice/recentlySlice'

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

describe('recentlySlice reducer', () => {
  const initialState = {
    recentlyItems: [],
    cartTotalQuantity: 0,
    cartTotalAmount: 0,
    previousURL: '',
  }

  beforeEach(() => {
    localStorageMock.clear.mockClear()
    localStorageMock.getItem.mockClear()
    localStorageMock.setItem.mockClear()
    localStorageMock.clear()
  })

  test('초기 상태는 예상과 일치한다', () => {
    expect(recentlyReducer(undefined, { type: '' })).toEqual(initialState)
  })

  test('loadRecently: localStorage에 값이 있으면 상태에 그대로 반영한다', () => {
    const storedItems = [
      { id: '1', name: 'Item 1' },
      { id: '2', name: 'Item 2' },
    ]
    localStorageMock.getItem.mockReturnValueOnce(JSON.stringify(storedItems))

    const state = recentlyReducer(initialState, loadRecently())

    expect(localStorageMock.getItem).toHaveBeenCalledWith('recentlyItems')
    expect(state.recentlyItems).toEqual(storedItems)
  })

  test('loadRecently: localStorage에 값이 없으면 빈배열 상태 유지', () => {
    localStorageMock.getItem.mockReturnValueOnce(null)

    const state = recentlyReducer(initialState, loadRecently())

    expect(localStorageMock.getItem).toHaveBeenCalledWith('recentlyItems')
    expect(state.recentlyItems).toEqual([])
  })

  test('addToRecently: 새로운 아이템이 앞에 추가되고, 배열 길이 최대 5개 유지', () => {
    const prevState = {
      ...initialState,
      recentlyItems: [
        { id: '1', title: 'Book 1', price: 10000, description: "description1", image: '/k1320393971.jpg' },
        { id: '2', title: 'Book 2', price: 15000, description: "description2", image: '/k1320393971.jpg' },
        { id: '3', title: 'Book 3', price: 20000, description: "description3", image: '/k1320393971.jpg' },
        { id: '4', title: 'Book 4', price: 25000, description: "description4", image: '/k1320393971.jpg' },
        { id: '5', title: 'Book 5', price: 30000, description: "description5", image: '/k1320393971.jpg' },
      ],
    }
    const newItem = { id: '6', name: 'Item 6' }

    const state = recentlyReducer(prevState, addToRecently(newItem))

    expect(state.recentlyItems.length).toBe(5)
    expect(state.recentlyItems[0]).toEqual(newItem)
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'recentlyItems',
      JSON.stringify(state.recentlyItems),
    )
  })

  test('addToRecently: 이미 존재하는 아이템 id면 삭제 후 앞에 재배치한다', () => {
    const prevState = {
      ...initialState,
      recentlyItems: [
        { id: '1', title: 'Book 1', price: 10000, description: "description1", image: '/k1320393971.jpg' },
        { id: '2', title: 'Book 2', price: 15000, description: "description2", image: '/k1320393971.jpg' },
        { id: '3', title: 'Book 3', price: 20000, description: "description3", image: '/k1320393971.jpg' },
      ],
    }
    const existingItem = { id: '2', name: 'Item 2' }

    const state = recentlyReducer(prevState, addToRecently(existingItem))

    expect(state.recentlyItems.length).toBe(3)
    expect(state.recentlyItems[0]).toEqual(existingItem)
    expect(state.recentlyItems.filter(i => i.id === '2').length).toBe(1)
  })
})
