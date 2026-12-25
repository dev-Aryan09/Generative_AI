import initGraph from "./graph/graph.js";
import { getApiKey, getSettingsFile, saveApiKey } from "./utils/file.utils.js";
import readline from "./utils/readline.js";

async function main() {
  const settings = await getSettingsFile();

  if (!settings.apiKey) {
    const apiKey = await readline.question("Please Enter Your API Key: ");
    await saveApiKey(apiKey);
  }

  const response = await getApiKey();

  if (response.error) {
    console.error("Invalid or expired API Key");

    const apiKey = await readline.question("Please Enter Your API Key: ");
    await saveApiKey(apiKey);
    return main();
  }

  await initGraph();

  readline.close();
}

export default main;
