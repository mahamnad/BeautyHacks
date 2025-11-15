/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

const { GoogleGenAI } = require("@google/genai")
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

// Create and deploy your first functions
// https://firebase.google.com/docs/functions/get-started

exports.helloWorld = onRequest((request, response) => {
  logger.info("Hello logs!", {structuredData: true});
  response.send("Hello from Firebase!");
});

exports.echoHelloWorld = onRequest((request, response) => { 
    logger.info(request.query.arg)

    response.send(request.query.arg.toUpperCase());
});


exports.analyzeBarcode = onRequest(
    { cors: true },
    (request, response) => { 

    if(request.query.barcode == null) { 
        response.send("Please enter in a barcode!");
    }

    const ai = new GoogleGenAI({ apiKey: "MY_API_KEY" });

    const prompt = `Analyze the following input, which will be a barcode number and provide relevant skincare insights: '${request.query.barcode}' If it's a barcode, try to identify the product(if known) and it's notable pro's and cons. Try to list the products ingredients, explaining each one's role, benefit, or risk for various skin types. Be as succinct as possible, no more than 500 words.`;

    ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: prompt,
      })
      .then( (aiResponse) => { 
        response.send(aiResponse.text); 
      })
      .catch(() => { 
        response.send("There was an error with the AI. Please try again later")
      });
});

