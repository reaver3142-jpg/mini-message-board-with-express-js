import express from 'express'
import path from 'node:path'
import indexRouter from './routers/indexRouter.mjs'
import newRouter from './routers/newRouter.mjs'

const app = express()
app.set('view engine', 'ejs')
app.set('views', path.join(import.meta.dirname, 'views'))

export const messages = [
    {
        "name": "reda",
        "text": "red"
    }
]

app.use("/", indexRouter)
app.use("/new", newRouter)


app.listen(3000, (req, res) => {
    console.log("server on ")
})