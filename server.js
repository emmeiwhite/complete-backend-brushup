import app from './src/app.js'

// Let's create our first API
/** --- Note Creation from the frontend, which we need to store on the backend, Most of the data or resources is created by the user in any application at least for dashboard area separate from busines related Backend stuff --- */

const PORT = 3000
app.listen(PORT, (req, res) => {
  console.log(`Server is listening on port ${PORT}`)
})
