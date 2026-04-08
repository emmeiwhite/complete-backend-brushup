import mongoose from 'mongoose'

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log(`Database successfully connected`)
  } catch (error) {
    console.error('DB connection error:', error.message)
    process.exit(1) // stop app if DB fails
  }
}

export default connectDB
