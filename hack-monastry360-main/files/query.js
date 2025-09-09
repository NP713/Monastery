// query.js (Corrected)
import * as dotenv from 'dotenv';
dotenv.config();
import readlineSync from 'readline-sync';
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { Pinecone } from '@pinecone-database/pinecone';
// --- Start of Changes ---
import { GoogleGenerativeAI } from '@google/generative-ai'; // Correct import

// Initialize clients once outside the loop for efficiency
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY); // Correct initialization
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
// --- End of Changes ---
const embeddings = new GoogleGenerativeAIEmbeddings({ apiKey: process.env.GEMINI_API_KEY, model: 'text-embedding-004' });
const pinecone = new Pinecone();
const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME);

// --- Main Chat Function ---
async function runChat(history) {
  try {
    const question = readlineSync.question('Ask a question: ');

    if (question.toLowerCase() === 'exit') {
        console.log('Exiting chat. Goodbye!');
        process.exit(0); // This will stop the script
    }
    
    // 1. Get Context from Pinecone based on the question
    console.log('🔎 Searching for relevant context...');
    const queryVector = await embeddings.embedQuery(question);
    const searchResults = await pineconeIndex.query({
      topK: 5,
      vector: queryVector,
      includeMetadata: true,
    });

    const context = searchResults.matches
                      .map(match => match.metadata.text)
                      .join("\n\n---\n\n");

    // 2. Create a prompt with the context and the question
    const prompt = `
      You are an expert in Data Structures and Algorithms.
      Based ONLY on the following context, answer the user's question.
      If the answer is not in the context, say "I could not find the answer in the provided document."

      CONTEXT:
      ---
      ${context}
      ---
      
      QUESTION:
      ${question}
    `;

    // 3. Start a chat session with the full history
    const chat = model.startChat({ history });
    const result = await chat.sendMessage(prompt);
    const response = result.response;
    const text = response.text();
    console.log(`\n🤖 AI: ${text}\n`);
    
    // 4. Update and return the history for the next turn
    history.push({ role: 'user', parts: [{ text: question }] });
    history.push({ role: 'model', parts: [{ text }] });
    return history;

  } catch (error) {
    console.error('❌ An error occurred during the chat:', error);
    return history; // Return existing history on error
  }
}

// --- Main Loop ---
async function main() {
  console.log('--- Chat with your PDF ---');
  console.log('Type "exit" to quit.');
  let history = []; // Start with an empty history
  
  while (true) {
    history = await runChat(history); // Keep the history for the next loop
  }
}

main();