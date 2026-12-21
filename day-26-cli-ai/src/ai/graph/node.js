import { ChatGroq } from "@langchain/groq";
import { getApiKey } from "../../utils/file.utils.js";
import { AIMessage } from "langchain";
import { upsertFiles } from "../tools/files.tool.js";

export async function LLMNode(state, config) {
  const model = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: (await getApiKey()).apiKey,
  });

  const modelWithTool = model.bindTools([upsertFiles]);

  const stream = await modelWithTool.stream(state.messages);

  process.stdout.write("[AI]: ");

  let aiMessage = null;
  for await (const chunk of stream) {
    process.stdout.write(chunk.text);
    console.log(chunk);

    aiMessage += chunk.text;
  }
  process.stdout.write("\n");

  return {
    messages: [...state.messages, new AIMessage(aiMessage)],
  };
}
