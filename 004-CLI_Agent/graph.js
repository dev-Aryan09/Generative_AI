import { ChatGroq } from "@langchain/groq";
import * as z from "zod";
import { StateGraph, START, END } from "@langchain/langgraph";

import dotenv from "dotenv";

dotenv.config();

const llmModel = new ChatGroq({
  model: "openai/gpt-oss-120b",
  apiKey: process.env.GROQ_API_KEY,
});

// ------------------ LLM Node --------------------
async function LLMNode(state) {
  // reading the current state
  console.log("LLM Node state: ", state);

  // return and update the state
  return {
    messages: [
      ...state.messages,
      {
        role: "assistent",
        content: "Hello User",
      },
    ],
  };
}

// ---------- Create Graph ----------
const graph = new StateGraph(
  // state schema
  z.object({
    messages: z.array(z.any()),
  }),
)
  .addNode("LLMNode", LLMNode)
  .addEdge(START, "LLMNode")
  .addEdge("LLMNode", END)
  .compile();

const graphResult = await graph.invoke({
  messages: [
    {
      role: "user",
      content: "Hello World!",
    },
  ],
});

console.log("Graph Result ", graphResult);
