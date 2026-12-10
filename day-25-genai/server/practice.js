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

dotenv.config();

// memory implementation
const memoryofchat = [];

// taking user input
const readline = rl.createInterface({ input, output });

// model setup
const model = new ChatGroq({
  model: "openai/gpt-oss-120b",
  apiKey: process.env.GRAQ_API_KEY,
});

// model usage
while (true) {
  const userInput = await readline.question("Enter your question: ");
  if (userInput.trim().toLowerCase() === "exit") break;
  //   input push in memory
  memoryofchat.push({
    role: "user",
    content: userInput,
  });
  //   ai reply
  let aimessage = "";

  //   ai reply stream
  const stremoutput = await model.stream(memoryofchat);
  for await (const element of stremoutput) {
    if (typeof element.content === "string") {
      aimessage += element.content;
      output.write(element.content);
    }
  }
  memoryofchat.push({
    role: "assistant",
    content: aimessage,
  });
  console.log();
}
readline.close();
