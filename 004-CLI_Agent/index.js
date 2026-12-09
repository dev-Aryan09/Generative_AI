import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv";
import rl from "readline/promises";
import { tool, createAgent } from "langchain";
import { z } from "zod";

dotenv.config();

const readline = rl.createInterface({
  input: process.stdin,
  output: process.stout,
});

const llmModel = new ChatGroq({
  model: "openai/gpt-oss-120b",
  apiKey: process.env.GROQ_API_KEY,
});

const events = [];

const createEventTool = tool(
  async ({ date, title, description }) => {
    /**
     *
     */
    events.push({
      date,
      title,
      description,
    });

    return "Event created";
  },
  {
    name: "createEvent",
    description: "Create an event with date, title and description",
    Schema: z.object({
      date: z.string(),
      title: z.string(),
      description: z.string(),
    }),
  },
);

const getEventsTool = tool(
  async function ({}) {
    return events;
  },
  {
    name: "getEvents",
    description: "Retrieve all events",
    schema: z.object({}),
  },
);

const agent = createAgent({
  model: llmModel,
  tools: [createEventTool, getEventsTool],
});

const messages = [];

while (true) {
  const userInput = await readline.question("Enter user input: ");
  messages.push({
    role: "user",
    content: userInput,
  });
  const response = await agent.invoke({ messages });

  // const response = await agent.stream({ messages }, { streamMode: "messages" });

  console.log(response);

  process.stdout.write("\n");
}
