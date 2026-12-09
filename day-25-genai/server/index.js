import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv";
import rl from "readline/promises";

dotenv.config();

const messages = [];

const readline = rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const model = new ChatGroq({
  model: "openai/gpt-oss-120b",
  apiKey: process.env.GRAQ_API_KEY,
});

while (true) {
  const userInput = await readline.question("Enter your question: ");
  if (userInput.trim().toLowerCase() === "exit") break;

  messages.push({
    role: "user",
    content: userInput,
  });

  const stream = await model.stream(messages);

  let aimessage = "";

  for await (const chunk of stream) {
    if (typeof chunk.content === "string") {
      aimessage += chunk.content;
      process.stdout.write(chunk.content);
    }
  }

  messages.push({
    role: "assistant",
    content: aimessage,
  });

  console.log(); // next prompt ke liye new line
}

readline.close();
