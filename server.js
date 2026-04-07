import express from 'express'
import app from './src/app.js'

app.use(express.json())
const notes = []

// 1. Data from the FE needs to be stored, which is called creating resource
app.post('/notes', (req, res) => {
  notes.push(req.body)
  res.status(201).json(req.body)
})

// 2. Get all notes. For this we use in REST API, GET method and same route
app.get('/notes', (req, res) => {
  res.status(200).json({
    message: 'notes fetched successfully',
    notes
  })
})

// 3. delete note, method of the api will be DELETE

app.delete('/notes/:id', (req, res) => {
  const id = parseInt(req.params.id)

  // Edge cases
  if (id < 0 || id >= notes.length) {
    res.status(404).json({ message: 'Note not found' })
  }

  // remove note
  const deletedNote = notes.splice(id, 1)

  res.status(200).json({
    message: 'Note deleted successfully',
    deletedNote: deletedNote[0]
  })
})

const PORT = 3000
app.listen(PORT, (req, res) => {
  console.log(`Server is listening on port ${PORT}`)
})
