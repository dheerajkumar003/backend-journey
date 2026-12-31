import { Router } from "express";
import { products, CATEGORIES, addProduct } from "../data/products.js";

const router = Router()

router.get("/", (req, res) => {
    let result = [...products];
    
    // Category-wise filter
    if(req.query.category) {
        if(Array.isArray(req.query.category)) {
            return res.status(400).json({ error: "category must be a single value" })
        }
        result = result.filter((el)=> el.category === req.query.category)
    }

    // Max-price
    if(req.query.maxPrice != undefined) {
        const maxPrice = Number(req.query.maxPrice)
        if(Number.isNaN(maxPrice) || !Number.isFinite(maxPrice) || maxPrice <= 0) {
            return res.status(400).json({error: "maxPrice must be a valid number"})
        }
        result = result.filter((el)=> el.price <= maxPrice)
    }

    //Low to High
    if(req.query.sort === "price") {
        result.sort((a, b) => a.price - b.price)
    } 
    //High to Low
    else if(req.query.sort === "-price") {
        result.sort((a, b) => b.price - a.price)
    } else if(req.query.sort !== undefined) {
        return res.status(400).json({error: "sort must be price or -price"})
    }

    res.json({data: result, count: result.length})

})

router.get("/:id", (req, res)=> {
    const pId = Number(req.params.id)
    
    if(!Number.isInteger(pId)) return res.status(400).json({error : "id must be a number"})
    
    const product = products.find((p)=> p.id === pId)
    
    if(!product) return res.status(404).json({error : "Product not found"})
    
    res.json(product)

})

router.post("/", (req, res)=> {
    const {name, category, price} = req.body ?? {}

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

    const product = addProduct({name:trimmedName, category, price})

    res.status(201).json(product)
})

export default router