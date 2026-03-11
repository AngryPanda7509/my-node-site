const express = require('express')
 
const app = express()
 
const PORT = 3000
 
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
app.get('/', (req, res) => {
    res.send("<h1>Welcome to My Website</h1>")
})
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
app.get('/about', (req, res) => {
    res.send("<h1>This page describes me.</h1>")
})
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
app.get('/game1', (req, res) => {
    res.send("<h1>Game 1</h1>")
})
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
app.get('/game2', (req, res) => {
    res.send("<h1>Game 2</h1>")
})
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
app.get('/game3', (req, res) => {
    res.send("<h1>Game 3</h1>")
})
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
app.get('/game4', (req, res) => {
    res.send("<h1>Game 4</h1>")
})
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
