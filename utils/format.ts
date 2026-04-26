

export const formatPrice = (amount: number) => {
    const value = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount)

    return value
}

export function formatQuantity(quantity: number, unit: string) {
    return quantity === 1 ? `${quantity} ${unit}` : `${quantity} ${unit}s`
}
