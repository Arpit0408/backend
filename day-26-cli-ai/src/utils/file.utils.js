import fs from "fs/promises";
import { HOME_DIR, CONFIG_DIR } from "./constant.js";
import path from "path";
import axios from "axios";

/**
 * Return the content of the settings file (create if it doesn't exist)
 */

export async function getSettingsFile() {
  // Ensure the config directory exists
  try {
    await fs.access(CONFIG_DIR);
  } catch (error) {
    await fs.mkdir(CONFIG_DIR, { recursive: true });
  }

  const settingsFilePath = path.join(CONFIG_DIR, "settings.json");

  try {
    await fs.access(settingsFilePath);
    const content = await fs.readFile(settingsFilePath, "utf-8");
    return JSON.parse(content);
  } catch (error) {
    await fs.writeFile(settingsFilePath, JSON.stringify({}));
    return {};
  }
}

/**
 * Save API key to the settings file
 */
export async function saveApiKey(apikey) {
  const settingsFilePath = path.join(CONFIG_DIR, "settings.json");
  const settingsContent = await getSettingsFile();
  await fs.writeFile(
    settingsFilePath,
    JSON.stringify({
      ...settingsContent,
      apikey,
    }),
  );
}

/**
 * Get API key from the settings file {check key valid or not}
 */
export async function getApiKey() {
  const settings = await getSettingsFile();
  console.log(settings);

  const apiKey = settings.apikey;
  console.log(apiKey);

  if (!apiKey) {
    return {
      error: "API key not found in settings file",
    };
  }

  try {
    const response = await axios.get("https://api.groq.com/openai/v1/models", {
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
    });

    return {
      apiKey,
    };
  } catch (err) {
    return {
      error: "Invalid API key",
    };
  }
}
