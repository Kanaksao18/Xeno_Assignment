import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { goal } = await req.json();

  try {
    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: `
You are a CRM marketing AI.

Return JSON only.

{
  "segmentName": "",
  "audienceSize": "",
  "channel": "",
  "message": "",
  "reasoning": ""
}
              `,
            },
            {
              role: "user",
              content: goal,
            },
          ],
          temperature: 0.7,
        }),
      }
    );

    const data = await response.json();

    const content =
      data.choices?.[0]?.message?.content || "{}";

    return NextResponse.json(JSON.parse(content));
  } catch (error) {
    return NextResponse.json(
      { error: "Generation failed" },
      { status: 500 }
    );
  }
}