export function requireApiKey(req, res, next ) {
    const key = req.get("x-api-key")
    if(!process.env.API_KEY  || !key || key !== process.env.API_KEY) {
        return res.status(401).json({error:"Invalid or missing API key" })
    }
    next()
}