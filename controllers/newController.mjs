import express from 'express'
import { messages } from '../app.mjs'

export async function addTo(req, res) {
    const { name, text } = req.body
    messages.unshift({ name, text })
    res.render('index', { messages })
}