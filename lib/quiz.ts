export interface QuizQuestion {
  question: string;
  choices: string[];
  correctIndex: number;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: "What does `typeof null` return in JavaScript?",
    choices: ["null", "undefined", "object", "string"],
    correctIndex: 2,
  },
  {
    question: "Which array method creates a new array with transformed elements?",
    choices: ["forEach()", "filter()", "map()", "reduce()"],
    correctIndex: 2,
  },
  {
    question: "What is the result of `0.1 + 0.2 === 0.3` in JavaScript?",
    choices: ["true", "false", "NaN", "undefined"],
    correctIndex: 1,
  },
  {
    question: "Which keyword declares a block-scoped variable in modern JS?",
    choices: ["var", "let", "const", "Both let and const"],
    correctIndex: 3,
  },
  {
    question: "What does the spread operator `...` do?",
    choices: [
      "Compresses arrays",
      "Expands an iterable into individual elements",
      "Always creates a deep copy",
      "Only merges objects",
    ],
    correctIndex: 1,
  },
];
