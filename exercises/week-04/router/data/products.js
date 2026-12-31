export const CATEGORIES = ["drinks", "food"]

export const products = [
    { id: 1, name: "Espresso", category: "drinks", price: 120, tags: ["hot", "coffee"] },
    { id: 2, name: "Iced Latte", category: "drinks", price: 180, tags: ["cold", "coffee"] },
    { id: 3, name: "Croissant", category: "food", price: 90, tags: ["bakery"] },
    { id: 4, name: "Green Tea", category: "drinks", price: 100, tags: ["hot", "tea"] },
    { id: 5, name: "Brownie", category: "food", price: 110, tags: ["bakery", "sweet"] },
]

let nextId = 6

export function addProduct({ name, category, price }) {
    const product = { id: nextId++, name, category, price, tags: [] }
    products.push(product)
    return product
}