const express = require('express')
 
const app = express()
 
const PORT = 3000
 
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html')
})

app.get('/about', (req, res) => {
  res.sendFile(__dirname + '/public/about.html')
})

app.get('/contact', (req, res) => {
  res.sendFile(__dirname + '/public/contact.html')
})

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
app.get('/game1', (req, res) => {
    res.send("<h1>Game 1</h1>")
})

app.get('/game2', (req, res) => {
    res.send("<h1>Game 2</h1>")
})

app.get('/game3', (req, res) => {
    res.send("<h1>Game 3</h1>")
})

app.get('/game4', (req, res) => {
    res.send("<h1>Game 4</h1>")
})

