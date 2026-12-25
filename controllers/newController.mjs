
import { messages } from '../db.mjs'

export async function addTo(req, res) {
    const { name, text } = req.body
    messages.unshift({ name, text })
    // res.redirect('index', { messages })
    res.redirect('/')
}