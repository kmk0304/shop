export interface IProducts {
    allProducts: IProduct[]
    products: IProduct[]
    recently: IProduct | undefined
    currentPage: number
    totalPages: number
    pageSize: number
    isLoading: boolean
    error: string
}

export interface IProduct {
    id: string
    isbn: string
    title: string
    subtitle: string
    author: string
    price: number
    image: string
    category: string
    publisher: string
    description: string
    stockStatus: string // in_stock, restocking_soon, out_of_stock
}

export interface ICartItem {
    id: string
    title: string
    price: number
    image: string
    quantity: number
}

export interface IRecntlyItem {
    id: string
    title: string
    description: string
    price: number
    image: string
}