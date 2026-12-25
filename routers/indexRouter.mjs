import express from 'express'
import { getAll } from '../controllers/indexController.mjs'

const router = express.Router()

router.get("/", getAll)

export default router;