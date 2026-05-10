import mongoose from 'mongoose'

const ChatSchema = new mongoose.Schema({
  sessionId: String,
  role: { type: String, enum: ['user', 'assistant'] },
  content: String,
  language: { type: String, default: 'en' },
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.models.ChatMessage ||
  mongoose.model('ChatMessage', ChatSchema)