import { useCallback, useState } from "react";
import { useChat } from "@ai-sdk/react";
import {
  DefaultChatTransport,
  TextStreamChatTransport,
  type UIMessage,
} from "ai";

import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { QuizResult } from "@/components/quiz/QuizResult";
import { QuizStep } from "@/components/quiz/QuizStep";
import { Button } from "@/components/ui/button";
import { QUIZ_QUESTIONS } from "@/lib/quiz";

type QuizPhase = "idle" | "question" | "result";

interface QuizState {
  phase: QuizPhase;
  questionIndex: number;
  score: number;
}

const INITIAL_QUIZ: QuizState = { phase: "idle", questionIndex: 0, score: 0 };

function getTextContent(msg: UIMessage): string {
  return msg.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("");
}

export default function Home() {
  const { messages, sendMessage, status, stop } = useChat({
    transport: new /* TextStreamChatTransport */ DefaultChatTransport({
      api: "/api/chat",
    }),
  });
  const [quiz, setQuiz] = useState<QuizState>(INITIAL_QUIZ);

  const handleChatSubmit = useCallback(
    (msg: PromptInputMessage) => {
      if (!msg.text.trim()) return;
      sendMessage({ text: msg.text });
    },
    [sendMessage],
  );

  const startQuiz = useCallback(() => {
    setQuiz({ phase: "question", questionIndex: 0, score: 0 });
    sendMessage({
      text: "I'm starting the JavaScript quiz! Get ready to give me feedback on my answers.",
    });
  }, [sendMessage]);

  const handleAnswer = useCallback(
    (choiceIndex: number, isCorrect: boolean) => {
      const question = QUIZ_QUESTIONS[quiz.questionIndex];
      const chosen = question.choices[choiceIndex];
      const nextIndex = quiz.questionIndex + 1;
      const newScore = quiz.score + (isCorrect ? 1 : 0);

      sendMessage({
        text: `"${question.question}" — I answered: "${chosen}" (${isCorrect ? "correct ✓" : "incorrect ✗"})`,
      });

      if (nextIndex >= QUIZ_QUESTIONS.length) {
        setQuiz({ phase: "result", questionIndex: nextIndex, score: newScore });
      } else {
        setQuiz({
          phase: "question",
          questionIndex: nextIndex,
          score: newScore,
        });
      }
    },
    [quiz, sendMessage],
  );

  const resetQuiz = useCallback(() => setQuiz(INITIAL_QUIZ), []);

  const isIdle = status === "ready" || status === "error";

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto">
      <header className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0">
        <h1 className="font-semibold text-sm">AI Elements · JS Quiz</h1>
        <span className="text-xs bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200 px-2 py-0.5 rounded-full">
          {process.env.NEXT_PUBLIC_OPENAI_KEY ? "openai" : "mock mode"}
        </span>
      </header>

      <Conversation className="flex-1 min-h-0">
        <ConversationContent>
          {messages.length === 0 && quiz.phase === "idle" && (
            <ConversationEmptyState
              title="JavaScript Quiz Chat"
              description="Chat freely or click Start Quiz to test your JS knowledge."
            />
          )}

          {messages.map((msg) => {
            const text = getTextContent(msg);
            if (!text) return null;
            return (
              <Message key={msg.id} from={msg.role as "user" | "assistant"}>
                <MessageContent>
                  <MessageResponse>{text}</MessageResponse>
                </MessageContent>
              </Message>
            );
          })}

          {quiz.phase === "question" && (
            <QuizStep
              question={QUIZ_QUESTIONS[quiz.questionIndex]}
              questionIndex={quiz.questionIndex}
              totalQuestions={QUIZ_QUESTIONS.length}
              onAnswer={handleAnswer}
            />
          )}

          {quiz.phase === "result" && (
            <QuizResult
              score={quiz.score}
              total={QUIZ_QUESTIONS.length}
              onRestart={resetQuiz}
            />
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div className="border-t border-border p-4 space-y-2 shrink-0">
        {quiz.phase === "idle" && isIdle && (
          <div className="flex justify-center">
            <Button onClick={startQuiz} size="sm">
              {messages.length === 0 ? "Start Quiz" : "Restart Quiz"}
            </Button>
          </div>
        )}

        <PromptInput onSubmit={handleChatSubmit}>
          <PromptInputTextarea
            placeholder={
              quiz.phase === "question"
                ? "Pick an answer above, or ask a question..."
                : "Ask about JavaScript..."
            }
          />
          <PromptInputFooter>
            <PromptInputSubmit status={status} onStop={stop} />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
}
