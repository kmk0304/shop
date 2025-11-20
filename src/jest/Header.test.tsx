import { render, screen, fireEvent } from '@testing-library/react'
import Header from '@/layouts/Header'
import { Provider } from 'react-redux'
import configureStore from 'redux-mock-store'
import '@testing-library/jest-dom'
import Search from '@/component/search/Search'
import { useRouter, useSearchParams } from 'next/navigation'

// mockStore 생성
const mockStore = configureStore([])

// next/navigation 모듈 목킹
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
}))

// pushMock을 초기화한 뒤 모킹 반환값 설정
let pushMock = jest.fn()

beforeEach(() => {
  pushMock = jest.fn()

  ;(useRouter as jest.Mock).mockReturnValue({
    push: pushMock,
  })

  ;(useSearchParams as jest.Mock).mockReturnValue({
    get: () => '',
  })

  pushMock.mockClear()
})

describe('검색 컴포넌트(Search)', () => {
  test('초기 input 값은 쿼리 파라미터 q값을 따른다', () => {
    ;(useSearchParams as jest.Mock).mockReturnValue({
      get: () => 'initial',
    })

    render(<Search />)

    expect(screen.getByPlaceholderText('검색어를 입력하세요')).toHaveValue('initial')
  })

  test('input 값 변경 시 상태 업데이트', () => {
    render(<Search />)
    const input = screen.getByPlaceholderText('검색어를 입력하세요')

    fireEvent.change(input, { target: { value: 'new text' } })
    expect(input).toHaveValue('new text')
  })

  test('Enter 키 입력 시 router.push 호출', () => {
    render(<Search />)
    const input = screen.getByPlaceholderText('검색어를 입력하세요')

    fireEvent.change(input, { target: { value: 'search-term' } })
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' })

    expect(pushMock).toHaveBeenCalledWith('/search?q=search-term')
  })

  test('검색 버튼 클릭 시 router.push 호출', () => {
    render(<Search />)
    const input = screen.getByPlaceholderText('검색어를 입력하세요')
    const button = screen.getByRole('button', { name: '검색' })

    fireEvent.change(input, { target: { value: 'button-search' } })
    fireEvent.click(button)

    expect(pushMock).toHaveBeenCalledWith('/search?q=button-search')
  })

  test('입력값이 없으면 router.push 호출 안 함', () => {
    render(<Search />)
    const button = screen.getByRole('button', { name: '검색' })

    fireEvent.click(button)
    expect(pushMock).not.toHaveBeenCalled()
  })
})

describe('장바구니 알림 배지', () => {
  test('cartItems가 있을 때 빨간 알림 배지가 렌더링된다', () => {
    const store = mockStore({
      cartSlice: {
        cartItems: [{ id: 1 }, { id: 2 }, { id: 3 }],
        isOpen: false,
      },
    })

    render(
      <Provider store={store}>
        <Header />
      </Provider>
    )

    const badge = screen.getByText('3')
    expect(badge).toBeInTheDocument()
    expect(badge).toHaveClass('bg-red-600')
  })

  test('cartItems가 없으면 알림 배지가 렌더링되지 않는다', () => {
    const store = mockStore({
      cartSlice: {
        cartItems: [],
        isOpen: false,
      },
    })

    render(
      <Provider store={store}>
        <Header />
      </Provider>
    )

    const badge = screen.queryByText(/\d+/)
    expect(badge).toBeNull()
  })
})
