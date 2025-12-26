import express from 'express'
import { logger } from './middleware/logger.js'

const app = express()

app.use(logger)
let port = 3000

app.get('/', (req, res) => {
  res.send({
    message: 'home page'
  })
})

app.listen(port, (req, res) => {
  console.log(`App listening on port : ${port}`)
})
