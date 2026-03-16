import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";
import { NextResponse } from "next/server";

// 1. Initialize AWS Client (for Freemium users)
const bedrockClient = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { idea, userApiKey, provider } = body; // userApiKey is the BYOK part

    const systemPrompt = `You are the FounderOS Agentic Board (Skeptical VC, Market Expert, Operator). 
    Analyze this startup idea: "${idea}". 
    Provide a brutal stress test and a validation plan. 
    Explain how FounderOS reduces validation costs from €5,000 to €50.`;

    // --- CASE 1: BYOK (User provides their own key) ---
    if (userApiKey && provider) {
      if (provider === "openai") {
        return await handleOpenAI(userApiKey, systemPrompt);
      } else if (provider === "gemini") {
        return await handleGemini(userApiKey, systemPrompt);
      }
    }

    // --- CASE 2: DEFAULT (Amazon Nova Pro for Freemium/Hackathon) ---
    const input = {
      modelId: "amazon.nova-pro-v1:0",
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify({
        messages: [{ role: "user", content: [{ text: systemPrompt }] }],
        inferenceConfig: { max_new_tokens: 2000, temperature: 0.7 },
      }),
    };

    const command = new InvokeModelCommand(input);
    const response = await bedrockClient.send(command);
    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    const analysis = responseBody.output.message.content[0].text;

    return NextResponse.json({ analysis, source: "Amazon Nova (Managed)" });

  } catch (error: any) {
    console.error("Analysis Error:", error);
    return NextResponse.json({ error: "Service Unavailable" }, { status: 500 });
  }
}

// --- BYOK Helper: OpenAI ---
async function handleOpenAI(key: string, prompt: string) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${key}` },
    body: JSON.stringify({
      model: "gpt-4-turbo",
      messages: [{ role: "system", content: prompt }],
    }),
  });
  const data = await res.json();
  return NextResponse.json({ analysis: data.choices[0].message.content, source: "BYOK (OpenAI)" });
}

// --- BYOK Helper: Gemini ---
async function handleGemini(key: string, prompt: string) {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${key}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });
  const data = await res.json();
  return NextResponse.json({ analysis: data.candidates[0].content.parts[0].text, source: "BYOK (Gemini)" });
}