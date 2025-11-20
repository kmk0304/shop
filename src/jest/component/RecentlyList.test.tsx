
import { render, screen } from '@testing-library/react';
import RecentlyList from '@/component/recent/RecentlyList';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import '@testing-library/jest-dom';
import { RecentlyItemProps } from '@/component/recent/RecentlyItem';

jest.mock('@/component/recent/RecentlyItem', () => {
  const MockRecentlyItem = (props: RecentlyItemProps) => (
    <li data-testid="recently-item">{props.item.id}</li>
  )
  MockRecentlyItem.displayName = 'MockRecentlyItem'

  return {
    __esModule: true,
    default: MockRecentlyItem,
  }
})

const mockStore = configureStore([]);

describe('RecentlyList Component', () => {
  test('recentlyItems가 있을 때 아이템이 렌더링 된다', () => {
    const store = mockStore({
      recentlySlice: {
        productsSlice: { products: [] },
        cartSlice: { cartItems: [] },
        recentlyItems: [
          { id: '1', title: 'Book 1', price: 10000, description: "description1", image: '/k1320393971.jpg' },
          { id: '2', title: 'Book 2', price: 15000, description: "description2", image: '/k1320393971.jpg' },
        ],
      },
    });

    render(
      <Provider store={store}>
        <RecentlyList />
      </Provider>
    );

    const items = screen.getAllByTestId('recently-item');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('1');
    expect(items[1]).toHaveTextContent('2');
  });

  test('recentlyItems가 비었을 때 "최근 본 상품 없음" 메시지 노출', () => {
    const store = mockStore({
      recentlySlice: { recentlyItems: [] },
    });

    render(
      <Provider store={store}>
        <RecentlyList />
      </Provider>
    );

    expect(screen.getByText(/최근 본 상품\s*없음/)).toBeInTheDocument();
  });
});
