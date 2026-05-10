import { NextResponse } from 'next/server'
import { connectDB } from '../../../lib/mongodb'
import ChatMessage from '../../../models/ChatMessage'

export async function POST(request) {
  try {
    await connectDB()
    const { sessionId, role, content, language } = await request.json()
    const message = await ChatMessage.create({
      sessionId, role, content, language
    })
    return NextResponse.json({ success: true, message })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function GET(request) {
  try {
    await connectDB()
    const { searchParams } = new URL(request.url)
    const sessionId = searchParams.get('sessionId')
    const messages = await ChatMessage.find({ sessionId })
      .sort({ createdAt: 1 })
    return NextResponse.json({ messages })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}