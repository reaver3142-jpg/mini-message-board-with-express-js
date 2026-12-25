
import { messages } from '../db.mjs'

export async function getAll(req, res) {
    res.render('index', { messages })
}
