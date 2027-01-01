import express from "express"
import healthRouter from "./routes/health.js"
import productsRouter from "./routes/products.js"
import { logger } from "./middleware/logger.js"
import { requestId } from "./middleware/requestId.js"

const PORT = Number(process.env.PORT) || 3000

const app = express()

app.use(requestId)

app.use(logger)

app.use(express.json())

app.use('/health', healthRouter)

app.use("/products", productsRouter)

app.use((req, res) => {
    res.status(404).json({ error: "Not found" })
})

app.use((err, req, res, next)=> {
    console.error("err:", err)
    const status = err.status || 500
    res.status(status).json({error: status < 500 ? err.message : "Something went wrong"})
})

app.listen(PORT,  ()=> {
    console.log(`Server running at http://localhost:${PORT}`)
})