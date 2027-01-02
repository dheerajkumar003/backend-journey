import express from "express"
import notesRouter from "./routes/notes.js"
import healthRouter from "./routes/health.js"
import { logger } from "./middleware/logger.js"
import { requestId } from "./middleware/requestId.js"

const PORT = Number(process.env.PORT)|| 3000

const app = express()

//1st
app.use(requestId)

//2nd
app.use(logger)

//3rd
app.use(express.json())

app.use('/health', healthRouter)

app.use('/notes', notesRouter)

app.use((req, res)=>{
    return res.status(404).json({error: "Not found"})
})

app.use((err, req, res, next) => {
    console.error(err)
    const status = err.status || 500
    res.status(status).json({error: status < 500 ? err.message :  "Something went wrong"})
})


app.listen(PORT, ()=> {
    console.log(`Server running at http://localhost:${PORT}`)
})