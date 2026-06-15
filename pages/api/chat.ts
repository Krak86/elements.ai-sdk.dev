import { convertToModelMessages, streamText } from "ai";
import type { UIMessage } from "ai";
import type { NextApiRequest, NextApiResponse } from "next";

import { getModel } from "@/lib/mock-model";

export const config = {
  api: {
    bodyParser: true,
  },
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    res.status(405).end();
    return;
  }

  const { messages }: { messages: UIMessage[] } = req.body;

  console.log(
    messages
      ?.map(
        (m) =>
          `${m.role}: ${m.parts.map((p) => (p.type === "text" ? p.text : `[${p.type}]`)).join("")}`,
      )
      .join("\n"),
  );

  const result = streamText({
    model: getModel(),
    system:
      "You are a friendly JavaScript quiz tutor. Give brief, encouraging feedback on quiz answers (1-2 sentences). If the user sends a general message, respond helpfully and concisely.",
    messages: await convertToModelMessages(messages),
  });

  result.pipeUIMessageStreamToResponse(res);
}
