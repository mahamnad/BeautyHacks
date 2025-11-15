import { GoogleGenAI } from "@google/genai"
import dotenv from "dotenv";
import readline from "readline";

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function runTest2() {
  rl.question("Enter a barcode for me to search up the product: ", async (input) => { 

    if (input.toLowerCase() === "exit") {
      rl.close();
      return;
    }
    
    console.log("Sure! Let me search that up for you!");

    const prompt = `Analyze the following input, which will be a barcode number and provide relevant skincare insights: '${input}' If it's a barcode, try to identify the product(if known) and it's notable pro's and cons. Try to list the products ingredients, explaining each one's role, benefit, or risk for various skin types. Be as succinct as possible, no more than 500 words.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });
    console.log(response.text);

    // Loop
    runTest2();
  }); 
}

runTest2();
