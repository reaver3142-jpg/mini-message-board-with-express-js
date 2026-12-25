import express from 'express'
import { addTo } from '../controllers/newController.mjs'

const router = express.Router()

router.use(express.json())
router.post("/", addTo)

export default router;