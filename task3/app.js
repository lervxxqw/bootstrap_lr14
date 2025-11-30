const express = require('express')
const app = express()
const port = 3000
const path = require('path');

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/task1', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/task1/task1.html'));
})
app.use(express.static(path.join(__dirname,'public')))

app.get('/task2', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/task2/task2.html'));
})
app.use(express.static(path.join(__dirname,'public')))

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})