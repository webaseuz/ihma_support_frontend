const axios = require("axios");
const fs = require("fs");
const path = require("path");

// Load the Uzbek Latin JSON file
const uzLatinPath = path.join(__dirname, "./src/app/config/i18n/locales/uz-latn.json");
const uzLatinData = JSON.parse(fs.readFileSync(uzLatinPath, "utf8"));

// API configuration
const apiUrl = "https://from-to.uz/api/v1/translate";

// Function to translate text
const translateText = async (text) => {
  try {
    const response = await axios.post(
      apiUrl,
      {
        body: {
          resultCase: "cyrill",
          lang_from: "uzn_Latn",
          lang_to: "kaa",
          text: text
        }
      },
      {
        headers: {
          accept: "application/json, text/plain, */*",
          "accept-language": "uz-UZ,uz;q=0.9,en-US;q=0.8,en;q=0.7,ru;q=0.6",
          "content-type": "application/json;charset=UTF-8",
          origin: "https://www.from-to.uz",
          priority: "u=1, i",
          referer: "https://www.from-to.uz/",
          "sec-ch-ua": '"Not/A)Brand";v="8", "Chromium";v="126", "Google Chrome";v="126"',
          "sec-ch-ua-mobile": "?0",
          "sec-ch-ua-platform": '"Windows"',
          "sec-fetch-dest": "empty",
          "sec-fetch-mode": "cors",
          "sec-fetch-site": "same-site",
          "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
        }
      }
    );
    console.log(response.data);
    return response.data.result; // Adjust based on actual API response structure
  } catch (error) {
    console.error(`Error translating text "${text}":`, error);
    return text; // Fallback to original text on error
  }
};

// Main function to handle the translation process
const translateJson = async () => {
  const translatedData = {};

  for (const [key, value] of Object.entries(uzLatinData)) {
    if (typeof value === "object") {
      translatedData[key] = {};
      for (const [subKey, subValue] of Object.entries(value)) {
        translatedData[key][subKey] = await translateText(subValue);
      }
    } else {
      translatedData[key] = await translateText(value);
    }
  }

  // Save the translated JSON to a new file
  const qrJsonPath = path.join(__dirname, "./src/app/config/i18n/locales/qr.json");
  fs.writeFileSync(qrJsonPath, JSON.stringify(translatedData, null, 2), "utf8");

  console.log("Translation completed and saved to qr.json");
};

// Run the translation process
translateJson();
