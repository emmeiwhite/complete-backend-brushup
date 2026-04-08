import mongoose from 'mongoose'

// 1. Create Schema
const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: 2
    },
    description: {
      type: String,
      trim: true,
      required: [true, 'Description is required']
    }
  },
  {
    timestamps: true
  }
)

// 2. Create Model
export const Note = mongoose.model('Note', noteSchema)
