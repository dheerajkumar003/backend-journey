export function validateNote(req, res, next) {
    const { title, body, pinned } = req.body || {}
    const trimmedTitle = typeof title === "string" ? title.trim() : ""

    if(trimmedTitle.length === 0 || trimmedTitle.length > 100) {
        return res.status(400).json({error:"title must be 1-100 characters"})
    }

    if(body !== undefined && (typeof body !== "string" || body.length > 1000)) {
        return res.status(400).json({error: "body must be a string up to 1000 characters"})
    }

    if(pinned !== undefined && typeof pinned !== "boolean") {
        return res.status(400).json({error: "pinned must be true or false"})
    }

    req.note = {title: trimmedTitle, body: body, pinned: pinned ?? false}
    next()

}
