import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import { logger } from './middleware/logger.js'

const app = express()

app.use(logger)
// To parse req.body
app.use(express.json())
let port = 3000

// Needed because ES modules don't have __dirname
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
app.use(express.urlencoded({ extended: true }))

// Serve static files
app.use(express.static(path.join(__dirname, 'public')))

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.post('/signup', (req, res) => {
  const { email, password } = req.body
  res.send({
    message: `User successfully registered`
  })
})
app.listen(port, (req, res) => {
  console.log(`App listening on port : ${port}`)
})
