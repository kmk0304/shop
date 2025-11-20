import { render, screen, fireEvent } from '@testing-library/react'
import MUIPagination from '@/component/pagination/MUIPagination'
import { Provider } from 'react-redux'
import configureStore from 'redux-mock-store'
import '@testing-library/jest-dom'
import { MockStoreEnhanced } from 'redux-mock-store'

const mockStore = configureStore([])

describe('MUIPagination Component', () => {
  let store: MockStoreEnhanced<unknown, object>

  const renderWithStore = () =>
    render(
      <Provider store={store}>
        <MUIPagination />
      </Provider>
    )

  beforeEach(() => {
    store = mockStore({
      productsSlice: {
        currentPage: 1,
        totalPages: 5,
      },
    })
    store.dispatch = jest.fn()
  })

  test('현재 페이지와 총 페이지 숫자가 반영된다', () => {
    renderWithStore()

    const selectedPage = screen.getByRole('button', { current: 'page' })
    expect(selectedPage).toHaveTextContent('1')

    expect(screen.getAllByRole('button', { name: /\d+/ }).length).toBeGreaterThanOrEqual(5)
  })

  test('페이지를 클릭하면 setCurrentPage 액션이 디스패치 된다', () => {
    renderWithStore()

    const page3Button = screen.getByRole('button', { name: 'Go to page 3' })
    fireEvent.click(page3Button)

    expect(store.dispatch).toHaveBeenCalledWith({ type: 'products/setCurrentPage', payload: 3 })
  })
})
