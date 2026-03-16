import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";

const bedrockClient = new BedrockRuntimeClient({ region: "us-east-1" });

export const handler = async (event: any) => {
  console.log("EVENT REÇU:", JSON.stringify(event, null, 2));

  try {
    const args = event.arguments || event;
    const { idea, imageBase64 } = args; // On suppose que tu envoies 'imageBase64' depuis le front

    if (!idea) {
      return "Erreur: L'idée est nécessaire pour l'analyse.";
    }

    // 1. On prépare le contenu du message
    const messageContent: any[] = [
      { text: `You are the FounderOS Agentic Board. Analyze this startup idea: "${idea}". 
               If an image is provided, it is a sketch or pitch deck page—incorporate it into your brutal VC verdict.` }
    ];

    // 2. L'EFFET WAOUH : Si une image est présente, on l'ajoute au payload
    if (imageBase64) {
      messageContent.push({
        image: {
          format: "png", // ou "jpeg"
          source: { bytes: imageBase64 } // Doit être une chaîne base64 sans le préfixe "data:image/png;base64,"
        }
      });
    }

    // 3. Un seul INPUT pour tout gérer
    const input = {
      modelId: "amazon.nova-pro-v1:0",
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify({
        messages: [{ role: "user", content: messageContent }],
        inferenceConfig: { max_new_tokens: 1000, temperature: 0.7 },
      }),
    };

    console.log(imageBase64 ? "Appel Nova Pro (Mode Multi-modal)..." : "Appel Nova Pro (Mode Texte)...");

    const command = new InvokeModelCommand(input);
    const response = await bedrockClient.send(command);
    
    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    const analysis = responseBody.output.message.content[0].text;

    return analysis;

  } catch (error: any) {
    console.error("ERREUR BEDROCK:", error);
    throw new Error(error.message || "Erreur interne au Board");
  }
};