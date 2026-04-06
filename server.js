const express = require('express')

// Creating the server
const app = express()

// Starting the server
app.listen(3000, (req, res) => {
  console.log(`listening on port 3000`)
})
