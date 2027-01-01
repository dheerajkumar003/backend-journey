import {CATEGORIES} from "../data/products.js"

export function validateProduct(req, res, next) {
    const { name, category, price } = req.body ?? {}

    const trimmedName = typeof name === "string" ? name.trim() : ""
    
    if(trimmedName.length === 0) {
        return res.status(400).json({error: "name is required"})
    } 

    if(!CATEGORIES.includes(category)) {
        return res.status(400).json({error: "category must be drinks or food"})
    }

    if(typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
        return res.status(400).json({error: "price must be a positive number"})
    } 
    req.product = { name: trimmedName, category, price }
    
    next()
}