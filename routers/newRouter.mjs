import express from 'express'
import { body, validationResult } from 'express-validator'
import { addTo } from '../controllers/newController.mjs'

const router = express.Router()

router.use(express.json())
router.post("/",
    body("name").trim().notEmpty().withMessage("name is required"),
    body("text").trim().notEmpty().withMessage("message is required"),
    (req, res, next) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).send(errors.array()[0].msg)
        }
        next()

    },
    addTo
)

export default router;