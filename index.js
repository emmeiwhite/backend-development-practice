import express from 'express'

const app = express()

let port = 3000

app.listen(port, (req, res) => {
  console.log(`App listening on port : ${port}`)
})
