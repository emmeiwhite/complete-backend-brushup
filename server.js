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
  const notes = await Note.find() // Guaranteed that it returns an array
  // const notes = await Note.findOne({ title: 'test_title ' }) // Guaranteed that it returns an object or null

  res.status(200).json({
    message: 'notes fetched successfully',
    notes: notes
  })
})

// 3. delete note, method of the api will be DELETE

app.delete('/notes/:id', async (req, res) => {
  const { id } = req.params
  try {
    const deletedNote = await Note.findOneAndDelete({ _id: id })

    // if note not found: Means ID was valid format but no data found → 404
    if (!deletedNote) {
      return res.status(404).json({
        message: 'Note not found'
      })
    }

    res.status(200).json({
      message: 'Note deleted successfully',
      note: deletedNote
    })
  } catch (error) {
    // Handles invalid MongoDB ID (wrong format) → 400
    res.status(400).json({
      message: 'Invalid ID',
      error: error.message
    })
  }
})

// update note: A note is already present on the server and FE wants to update it

app.patch('/notes/:id', async (req, res) => {
  try {
    const id = req.params.id
    const updates = req.body

    // 1. check empty body
    if (!updates || Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No data provided to update' })
    }

    //2. allow only specific fields
    const allowedFields = ['title', 'description']

    /*
    for (let key of Object.keys(updates)) {
      const isValid = allowedFields.includes(key)
      if (!isValid) {
        return res.status(400).json({
          message: 'Invalid fields in update'
        })
      }
    }*/
    const isValid = Object.keys(updates).every(key => allowedFields.includes(key))
    if (!isValid) {
      return res.status(400).json({
        message: 'Invalid fields in update'
      })
    }

    // 3. Update in DB
    const updatedNote = await Note.findOneAndUpdate(
      {
        _id: id
      },
      updates,
      { new: true, runValidators: true }
    )

    // 4. Not found
    if (!updatedNote) {
      return res.status(404).json({
        message: 'Note not found'
      })
    }

    res.status(200).json({
      message: 'Note updated successfully',
      note: updatedNote
    })
  } catch (error) {
    res.status(400).json({
      message: 'Invalid ID',
      error: error.message
    })
  }
})

const PORT = 3000 || process.env.PORT
app.listen(PORT, (req, res) => {
  console.log(`Server is listening on port ${PORT}`)
})
