import { PDFParse } from "pdf-parse";
import fs from "fs/promises";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { CohereEmbeddings } from "@langchain/cohere";
import "dotenv/config";
import { Pinecone } from "@pinecone-database/pinecone";

// reading pdf using pdf parse
const parser = new PDFParse({
  data: await fs.readFile("./story.pdf"),
});

// extract all text from pdfs
const text = (await parser.getText({ pageJoiner: "" })).text;

// text spilletter
const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 500,
  chunkOverlap: 100,
});

const chunks = await splitter.splitText(text);
// console.log("chunks are ", chunks);

// INIT EMBEDDING model
const embeddings = new CohereEmbeddings({
  model: "embed-v5.0-fast",
  apiKey: process.env.COHERE_API_KEY,
});

const vectors = await embeddings.embedDocuments(chunks);
console.log(vectors);

// INIT PINECONE CLIENT
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const index = pc.Index({
  name: "cohort-rag",
  host: "https://cohort-rag-3vu4gc1.svc.aped-4627-b74a.pinecone.io",
});

await index.documents.upsert({
  documents: vectors.map((vector, index) => {
    return {
      _id: `chunk-${index}`,
      embeddings: vector,
      content: chunks[index],
    };
  }),
});
