import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";

const bedrockClient = new BedrockRuntimeClient({ region: "us-east-1" });

export const handler = async (event: any) => {
  console.log("EVENT REÇU:", JSON.stringify(event, null, 2)); // Pour voir ce qui arrive vraiment

  try {
    // AppSync place les arguments dans event.arguments
    // Si c'est un test console, c'est parfois directement dans event
    const args = event.arguments || event;
    const idea = args.idea;

    if (!idea) {
      console.error("ERREUR: 'idea' est vide ou undefined");
      return "Erreur: Le Board n'a pas reçu d'idée à analyser.";
    }

    const systemPrompt = `You are the FounderOS Agentic Board. 
    Analyze this startup idea: "${idea}". 
    Be brutal, fast, and actionable. Give a VC verdict, a market risk, and a tech MVP step.`;

    console.log("Appel de Bedrock Nova Pro...");

    const input = {
      modelId: "amazon.nova-pro-v1:0",
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify({
        messages: [{ role: "user", content: [{ text: systemPrompt }] }],
        inferenceConfig: { max_new_tokens: 1000, temperature: 0.7 },
      }),
    };

    const command = new InvokeModelCommand(input);
    const response = await bedrockClient.send(command);
    
    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    const analysis = responseBody.output.message.content[0].text;

    console.log("Analyse Nova Pro terminée avec succès.");
    return analysis;

  } catch (error: any) {
    console.error("ERREUR LORS DE L'APPEL BEDROCK:", error);
    throw new Error(error.message || "Erreur interne au Board");
  }
};
