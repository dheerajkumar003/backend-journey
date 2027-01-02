import { Router } from "express";
import { createNote, notes } from "../data/notes.js";
import { validateNote } from "../middleware/validateNote.js";

/* 
404 - Not Found
400 - Bad Request
*/

const router = Router()

//Get seacrh, filter, sort
router.get("/", (req, res)=> {
    let result  = [...notes]
    const {pinned, search} = req.query
    
    if(pinned !== undefined) {
        if (pinned === "true") {
            result = result.filter((el)=> el.pinned === true)
        } else if (pinned === "false") {
            result = result.filter((el)=> el.pinned === false)
        } else {
            return res.status(400).json({error: "pinned must be true or false"})
        }
    }

    if(search !== undefined) {
        if(typeof search !== "string"){
            return res.status(400).json({error: "search must be a single value"})
        }

        const word = search.toLowerCase()
        result = result.filter((el)=> el.title.toLowerCase().includes(word) || el.body.toLowerCase().includes(word))
    }


    result.sort((a, b)=> {
        if(a.pinned !== b.pinned) return a.pinned ? -1 : 1
        return b.createdAt.localeCompare(a.createdAt)
    })

    res.json({data: result, count: result.length})
})

//Get by Id
router.get('/:id', (req, res)=> {

    const nId = Number(req.params.id)

    if(!Number.isInteger(nId)) return res.status(400).json({error: "id must be a number"})

        //Look from original array of DB rather than result(duplicate array)
        const note = notes.find((el)=> el.id === nId)

        if(!note) return  res.status(404).json({error: "note not found"})

        res.status(200).json(note)    
})


//Create

router.post("/", validateNote, (req, res)=>{
    const note = createNote(req.note)
    res.status(201).json(note)
})

export default router 