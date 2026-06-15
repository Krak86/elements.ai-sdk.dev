import { openai } from "@ai-sdk/openai";
import { MockLanguageModelV3, simulateReadableStream } from "ai/test";

const MOCK_RESPONSES = [
  "Starting the quiz! I'll give you feedback after each answer. Good luck!",
  "Great! typeof null returns 'object' — a famous JavaScript quirk from the language's early days.",
  "Correct! map() transforms each element and returns a brand-new array, unlike forEach which returns nothing.",
  "Right! 0.1 + 0.2 is actually 0.30000000000000004 due to IEEE 754 floating-point representation.",
  "Exactly! Both let and const are block-scoped. The difference is const can't be reassigned.",
  "Yes! The spread operator expands an iterable into individual elements — super useful for copying and merging.",
  "Well done! You've completed the quiz. JavaScript has many fascinating quirks worth knowing.",
];

let callCount = 0;

const mockModel = new MockLanguageModelV3({
  doStream: async () => {
    const response = MOCK_RESPONSES[callCount % MOCK_RESPONSES.length];
    callCount++;
    const words = response.split(" ");
    return {
      stream: simulateReadableStream({
        chunkDelayInMs: 35,
        chunks: [
          { type: "text-start" as const, id: "txt-1" },
          ...words.map((word) => ({
            type: "text-delta" as const,
            id: "txt-1",
            delta: word + " ",
          })),
          { type: "text-end" as const, id: "txt-1" },
          { type: "reasoning-start" as const, id: "reasoning_123" },
          {
            type: "reasoning-delta",
            id: "reasoning_123",
            delta: "This is some reasoning",
          },
          { type: "reasoning-end", id: "reasoning_123" },
          /*      {
            type: "source-url",
            sourceId: "https://example.com",
            url: "https://example.com",
          }, */
          {
            type: "finish" as const,
            usage: {
              inputTokens: {
                total: 20,
                noCache: undefined,
                cacheRead: undefined,
                cacheWrite: undefined,
              },
              outputTokens: {
                total: words.length,
                noCache: undefined,
                cacheRead: undefined,
                cacheWrite: undefined,
              },
            },
            finishReason: "stop" as const,
          },
        ],
      }),
    };
  },
});

export function getModel() {
  if (process.env.OPENAI_API_KEY) {
    return openai("gpt-4o-mini");
  }
  return mockModel;
}
