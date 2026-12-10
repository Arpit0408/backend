// 1. imports + dotenv.config()
// 2. readline setup
// 3. model (ChatGroq)
// 4. tool (createEvent / getEvents)
// 5. agent (createAgent)
// 6. while loop + agent.stream

import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv";
import rl from "readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { tool, createAgent } from "langchain";
import * as z from "zod";

dotenv.config();

// memory implementation
const memoryofchat = [];

// all events
const events = [];

// taking user input
const readline = rl.createInterface({ input, output });

// model setup
const model = new ChatGroq({
  model: "openai/gpt-oss-120b",
  apiKey: process.env.GRAQ_API_KEY,
});

// craete event
const createEventTool = tool(
  async function ({ date, title, description }) {
    events.push({ date, title, description });
    return "Event created";
  },
  {
    name: "createEvent",
    description: "Creates a new event with a date, title, and description",
    schema: z.object({
      date: z.string(),
      title: z.string(),
      description: z.string(),
    }),
  },
);

// get all events
const getEventsTool = tool(
  async function ({}) {
    console.log("Retrieving events:", events);
    return JSON.stringify(events);
  },
  {
    name: "getEvents",
    description: "Retrieves all events",
    schema: z.object({}),
  },
);

// create agents
const agent = createAgent({
  model,
  tools: [createEventTool, getEventsTool],
});

// use of agents
while (true) {
  const userInput = await readline.question("Enter your input: ");
  memoryofchat.push({ role: "user", content: userInput });
  const response = await agent.stream(
    {
      messages: [
        {
          role: "user",
          content: userInput,
        },
      ],
    },
    { streamMode: "messages" },
  );
  let aiMessage = "";
  for await (const [chunk, metadata] of response) {
    aiMessage += chunk.content;
    process.stdout.write(chunk.content);
  }
  memoryofchat.push({
    role: "assistant",
    content: aiMessage,
  });
  console.log();
}

readline.close();
