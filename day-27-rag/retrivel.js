import { ChatCohere, CohereEmbeddings } from "@langchain/cohere";
import "dotenv/config";
import { Pinecone } from "@pinecone-database/pinecone";
import { HumanMessage, ToolMessage, AIMessage } from "langchain";

const userInput = "first job experience of arav";

// init cohere embededding model
const embeddings = new CohereEmbeddings({
  model: "embed-v5.0-fast",
  apiKey: process.env.COHERE_API_KEY,
});

// create vector
const vector = await embeddings.embedQuery(userInput);

// init pinecone
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

const index = pc.Index({
  name: "cohort-rag",
  host: "https://cohort-rag-3vu4gc1.svc.aped-4627-b74a.pinecone.io",
});

// query pinecone
const results = await index.documents.search({
  topK: 3,
  scoreBy: [
    {
      type: "dense_vector",
      fields: ["embeddings"],
      values: vector,
    },
  ],
  includeFields: ["content"],
});

// init chat model
const model = new ChatCohere({
  model: "command-a-03-2025",
  apiKey: process.env.COHERE_API_KEY,
});

const messages = [];

messages.push(new HumanMessage(userInput));

messages.push(
  new ToolMessage({
    content: JSON.stringify(results),
  }),
);

const aiResponse = await model.stream(messages);

// console.log(aiResponse);

for await (const chunk of aiResponse) {
  process.stdout.write(chunk.text);
}
