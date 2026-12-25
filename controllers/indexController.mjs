import fs from 'node:fs/promises'
import path from 'node:path'
import { messages } from '../app.mjs'

export async function getAll(req, res) {
    res.render('index', { messages })
}
