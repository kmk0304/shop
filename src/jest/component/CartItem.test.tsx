
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import CartItem from "@/component/cart/CartItem"
import '@testing-library/jest-dom'
import priceFormat from "@/utils/priceFormat"

jest.mock('@/utils/priceFormat', () => jest.fn((price) => `${price.toLocaleString()}`))

describe("CartItem 컴포넌트", () => {
  const item = { id: "1", title: "Item 1", price: 1000, quantity: 3, image: "/k1320393971.jpg" }
  const onIncrease = jest.fn()
  const onDecrease = jest.fn()
  const onDelete = jest.fn()

  beforeEach(() => {
    render(<CartItem item={item} onIncrease={onIncrease} onDecrease={onDecrease} onDelete={onDelete} />)
    jest.clearAllMocks()
  })

  test("상품명, 설명, 수량, 가격 정상 렌더링", () => {
    expect(screen.getByText(item.title)).toBeInTheDocument()
    expect(screen.getByText(item.quantity.toString()))
    expect(screen.getByText(`${priceFormat(item.price * item.quantity)}원`)).toBeInTheDocument()
  })

  test("증가 버튼 클릭 시 onIncrease 콜백 호출", async () => {
    const user = userEvent.setup()

    const increaseButton = screen.getByText("+")
    await user.click(increaseButton)
    expect(onIncrease).toHaveBeenCalledTimes(1)
    expect(onIncrease).toHaveBeenCalledWith(item)
  })

  test("감소 버튼 클릭 시 onDecrease 콜백 호출", async () => {
    const user = userEvent.setup()

    const decreaseButton = screen.getByText("-")
    await user.click(decreaseButton)
    expect(onDecrease).toHaveBeenCalledTimes(1)
    expect(onDecrease).toHaveBeenCalledWith(item)
  })

  test("삭제 버튼 클릭 시 onDelete 콜백 호출", async () => {
    const user = userEvent.setup()

    const deleteButton = screen.getByRole("button", { name: '/delete/1' })
    await user.click(deleteButton)
    expect(onDelete).toHaveBeenCalledTimes(1)
    expect(onDelete).toHaveBeenCalledWith(item.id)
  })
})
