export type Option = {
  text: string;
  rationale: string;
  isCorrect: boolean;
};

export type Question = {
  id: number;
  category: string;
  question: string;
  options: Option[];
  hint?: string;
};

export type QuizState = 'start' | 'active' | 'review' | 'about';