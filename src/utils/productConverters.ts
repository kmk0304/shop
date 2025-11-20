import { ICartItem, IProduct, IRecntlyItem } from "@/types"

export function productToCartItem(product: IProduct, quantity: number = 1): ICartItem {
    return {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: quantity,
    }
}

export function productToRecentlyItem(product: IProduct): IRecntlyItem {
    return {
        id: product.id,
        title: product.title,
        description: product.description,
        price: product.price,
        image: product.image,
    }
}