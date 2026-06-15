import { Button } from "@/components/ui/button";
import type { QuizQuestion } from "@/lib/quiz";

interface QuizStepProps {
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  onAnswer: (choiceIndex: number, isCorrect: boolean) => void;
}

export function QuizStep({
  question,
  questionIndex,
  totalQuestions,
  onAnswer,
}: QuizStepProps) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-3 w-full">
      <p className="text-xs text-muted-foreground font-medium">
        Question {questionIndex + 1} of {totalQuestions}
      </p>
      <p className="font-medium text-sm leading-relaxed">{question.question}</p>
      <div className="grid grid-cols-2 gap-2">
        {question.choices.map((choice, i) => (
          <Button
            key={i}
            variant="outline"
            size="sm"
            className="text-left justify-start h-auto py-2 px-3 text-xs whitespace-normal"
            onClick={() => onAnswer(i, i === question.correctIndex)}
          >
            <span className="font-mono text-muted-foreground mr-2 shrink-0">
              {String.fromCharCode(65 + i)}.
            </span>
            {choice}
          </Button>
        ))}
      </div>
    </div>
  );
}
