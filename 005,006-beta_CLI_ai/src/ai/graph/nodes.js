import { ChatGroq } from "@langchain/groq";
import { getApiKey } from "../../utils/file.utils.js";
import { AIMessage } from "langchain";

/**
 * Handles the LLM node logic for the state graph.
 * @param {Object} state - The current state of the graph.
 * @returns {Promise<Object>} - The updated state after processing.
 */
export async function LLMNode(state) {
  // console.log("Inside LLM Node", state);

  const llmModel = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: (await getApiKey()).apiKey,
  });

  const stream = await llmModel.stream(state.messages);

  let aiMessage = "";
  for await (const chunk of stream) {
    process.stdout.write(chunk.content)
    aiMessage += chunk.content;
  }

  process.stdout.write("\n");

  return {
    messages: [...state.messages, new AIMessage(aiMessage)],
  };
}
