// server.js
import * as dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { Pinecone } from '@pinecone-database/pinecone';
import { GoogleGenerativeAI } from '@google/generative-ai';

// --- INITIALIZE CLIENTS (do this once) ---
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
const embeddings = new GoogleGenerativeAIEmbeddings({ apiKey: process.env.GEMINI_API_KEY, model: 'text-embedding-004' });
const pinecone = new Pinecone();
const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME);

// --- SETUP THE EXPRESS APP ---
const app = express();
app.use(express.json()); // Middleware to parse JSON bodies
app.use(cors()); // Middleware to enable CORS

const PORT = process.env.PORT || 3000;

// --- DEFINE THE API ENDPOINT ---
app.post('/chat', async (req, res) => {
  try {
    const { question, history } = req.body;

    if (!question) {
      return res.status(400).json({ error: 'Question is required.' });
    }

    // 1. Get Context from Pinecone
    const queryVector = await embeddings.embedQuery(question);
    const searchResults = await pineconeIndex.query({
      topK: 5,
      vector: queryVector,
      includeMetadata: true,
    });
    const context = searchResults.matches.map(match => match.metadata.text).join("\n\n---\n\n");

    // 2. Create the prompt
    const prompt = `
      You are an sikkim tour guide.
      Based ONLY on the following context, answer the user's question.
      If the answer is not in the context, say "I could not find the answer in the provided document."

      CONTEXT:
      ---
      ${context}
      ---
      
      QUESTION:
      ${question}
    `;

    // 3. Send to Gemini
    const chat = model.startChat({ history: history || [] });
    const result = await chat.sendMessage(prompt);
    const response = result.response;
    const text = response.text();
    
    res.json({ answer: text });

  } catch (error) {
    console.error('Error in /chat endpoint:', error);
    res.status(500).json({ error: 'An internal server error occurred.' });
  }
});

// --- START THE SERVER ---
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});