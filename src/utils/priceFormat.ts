const priceFormat = (price:number) => {
    if (!price) return '0'
    return price.toLocaleString('ko-Kr')
}

export default priceFormat