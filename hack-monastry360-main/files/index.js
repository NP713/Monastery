// index.js (Corrected)
import * as dotenv from 'dotenv';
dotenv.config();
import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { Pinecone } from '@pinecone-database/pinecone';
import { PineconeStore } from '@langchain/pinecone';

async function main() {
  try {
    console.log('--- Starting PDF Indexing ---');

    const loader = new PDFLoader('./training.pdf');
    const docs = await loader.load();
    console.log(`📄 Loaded ${docs.length} document(s) from PDF.`);

    const textSplitter = new RecursiveCharacterTextSplitter({
      // A larger chunk size gives more context to the model
      chunkSize: 1500,
      chunkOverlap: 200, // A larger overlap helps maintain context between chunks
    });

    const chunkedDocs = await textSplitter.splitDocuments(docs);
    console.log(`🔪 Split document into ${chunkedDocs.length} chunks.`);

    const embeddings = new GoogleGenerativeAIEmbeddings({
      apiKey: process.env.GEMINI_API_KEY,
      model: 'text-embedding-004',
    });

    const pinecone = new Pinecone();
    const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME);

    console.log('🌲 Upserting chunks into Pinecone index... This may take a while.');
    await PineconeStore.fromDocuments(chunkedDocs, embeddings, {
      pineconeIndex,
      maxConcurrency: 5,
    });

    console.log('✅ Successfully indexed your document!');
    console.log('--- Indexing Complete ---');
  } catch (error) {
    console.error('❌ An error occurred during indexing:', error);
  }
}

main();