import { Button } from "@/components/ui/button";

interface QuizResultProps {
  score: number;
  total: number;
  onRestart: () => void;
}

export function QuizResult({ score, total, onRestart }: QuizResultProps) {
  const percentage = Math.round((score / total) * 100);
  const label =
    percentage >= 80
      ? "Excellent work!"
      : percentage >= 60
        ? "Good job!"
        : "Keep practicing!";

  return (
    <div className="rounded-xl border border-border bg-muted/30 p-6 text-center space-y-4 w-full">
      <h2 className="font-semibold text-base">Quiz Complete!</h2>
      <p className="text-muted-foreground text-sm">
        {label} You scored{" "}
        <span className="text-foreground font-semibold">
          {score}/{total}
        </span>{" "}
        ({percentage}%)
      </p>
      <div className="w-full bg-secondary rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <Button onClick={onRestart} size="sm" variant="outline">
        Try Again
      </Button>
    </div>
  );
}
