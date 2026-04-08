import express from 'express'
import app from './src/app.js'
import connectDB from './src/db/db.js'
import { Note } from './src/models/note.model.js'

import dotenv from 'dotenv'
dotenv.config()

app.use(express.json())

//connect DB
connectDB()

// 1. Data from the FE needs to be stored, which is called creating resource
app.post('/notes', async (req, res) => {
  try {
    const { title, description } = req.body
    const newNote = await Note.create({ title, description })
    res.status(201).json({
      message: 'Note created successfully',
      note: newNote
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// 2. Get all notes. For this we use in REST API, GET method and same route
app.get('/notes', async (req, res) => {
  // const notes = await Note.find() // Guaranteed that it returns an array
  const notes = await Note.findOne({ title: 'test_title ' }) // Guaranteed that it returns an object or null

  res.status(200).json({
    message: 'notes fetched successfully',
    notes: notes
  })
})

// 3. delete note, method of the api will be DELETE

app.delete('/notes/:index', (req, res) => {
  const index = parseInt(req.params.index)

  // Edge cases
  if (index < 0 || index >= notes.length) {
    res.status(404).json({ message: 'Note not found' })
  }

  // remove note
  const deletedNote = notes.splice(index, 1)

  res.status(200).json({
    message: 'Note deleted successfully',
    deletedNote: deletedNote[0]
  })
})

// update note: A note is already present on the server and FE wants to update it

app.patch('/notes/:index', (req, res) => {
  const index = parseInt(req.params.index)

  // 1. Check valid index
  if (index < 0 || notes.length >= notes.length) {
    return res.status(404).json({
      message: 'Note not found'
    })
  }

  const note = notes[index]
  const updates = req.body

  // 2. Check empty body
  if (!updates || Object.keys(updates).length === 0) {
    return res.status(400).json({ message: 'No data provided  to update' })
  }

  // 3. Allow only specific fields
  const allowedFields = ['title', 'description'] // this is from the design (entities)

  for (let key in updates) {
    if (!allowedFields.includes(key)) {
      return res.status(400).json({ message: `Invalid field: ${key}` })
    }
  }

  // 4. apply updates
  const updatedNote = { ...note, ...updates }
  notes[index] = updatedNote

  return res.status(200).json({
    message: 'Note updated successfully',
    note: updatedNote
  })
})

const PORT = 3000 || process.env.PORT
app.listen(PORT, (req, res) => {
  console.log(`Server is listening on port ${PORT}`)
})
