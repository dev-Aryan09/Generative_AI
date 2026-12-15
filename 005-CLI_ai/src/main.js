import { getApiKey, getSettingsFile, saveApiKey } from "./utils/file.utils.js";
import readline from "./utils/readline.js";

async function main() {
  const settings = await getSettingsFile();

  if (!settings.apiKey) {
    const apiKey = await readline.question("Please Enter Your API Key: ");
    await saveApiKey(apiKey);
  }

  const apiKey = await getApiKey();

  readline.close();
}

export default main;
