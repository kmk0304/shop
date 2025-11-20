import { render, screen } from '@testing-library/react'
import ProductItem from '@/component/product/ProductItem'
import '@testing-library/jest-dom'
import { CartButtonProps } from '@/component/cart/CartButton'

const productInStock = {
  id: '1',
  isbn: '1234567890',
  title: 'Test Book Title',
  subtitle: 'Subtitle',
  author: 'Test Author',
  price: 15000,
  image: '/test-image.jpg',
  category: 'Category1',
  publisher: 'Test Publisher',
  description: 'This is a test book description.',
  stockStatus: 'in_stock',  
}

const productOutOfStock = {
  ...productInStock,
  id: '2',
  stockStatus: 'out_of_stock',  
}

const productRestocking = {
  ...productInStock,
  id: '3',
  stockStatus: 'restocking_soon',  
}

jest.mock('@/component/cart/CartButton', () => {
  const MockCartButton = (props: CartButtonProps) => (
    <button disabled={props.disabled}>담기</button>
  )
  MockCartButton.displayName = 'MockCartButton'

  return {
    __esModule: true,
    default: MockCartButton,
  }
})

jest.mock('next/navigation', () => ({
  useRouter: jest.fn()
}))

describe('ProductItem Component', () => {
  test('상품 이미지와 주요 정보가 정상 렌더링 된다', () => {
    render(<ProductItem product={productInStock} />)

    expect(screen.getByAltText(/Test Book Title/)).toBeInTheDocument()

    expect(screen.getByText('Category1')).toBeInTheDocument()
    expect(screen.getByText('Test Book Title')).toBeInTheDocument()
    expect(screen.getByText(/저자: Test Author/)).toBeInTheDocument()
    expect(screen.getByText(/출판사: Test Publisher/)).toBeInTheDocument()
    expect(screen.getByText(/This is a test book description\./)).toBeInTheDocument()
    expect(screen.getByText(/15,000원/)).toBeInTheDocument()
  })

  test('품절 상태일 때 "품절" 뱃지 노출 및 장바구니 버튼 비활성화', () => {
    render(<ProductItem product={productOutOfStock} />)

    expect(screen.getByText('품절')).toBeInTheDocument()

    expect(screen.queryByText('재입고 예정')).not.toBeInTheDocument()

    const button = screen.getByRole('button', { name: '담기' })
    expect(button).toBeDisabled()
  })

  test('재입고 예정 상태일 때 "재입고 예정" 뱃지 노출', () => {
    render(<ProductItem product={productRestocking} />)

    expect(screen.getByText('재입고 예정')).toBeInTheDocument()

    expect(screen.queryByText('품절')).not.toBeInTheDocument()

    const button = screen.getByRole('button', { name: '담기' })
    expect(button).not.toBeDisabled()
  })
})
