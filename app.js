const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello vavval')
})

app.listen(port, () => {
  console.log(`Example app listening  port ${port}`)
})

app.get('/profile', (req, res) => {
    res.json({
        name: 'vavval',
        age: 20,
        email: 'vavval@example.com'
    })
})