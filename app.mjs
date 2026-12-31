import express from 'express'
import path from 'node:path'
import indexRouter from './routers/indexRouter.mjs'
import newRouter from './routers/newRouter.mjs'

const app = express()
app.use(express.urlencoded({ extended: false }))

app.set('view engine', 'ejs')
app.set('views', path.join(import.meta.dirname, 'views'))

app.use("/", indexRouter)
app.use("/new", newRouter)


app.listen(3000, () => {
    console.log("server on ")
})