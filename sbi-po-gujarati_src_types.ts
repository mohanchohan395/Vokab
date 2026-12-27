export type VocabularyWord = {
  id: string;
  word: string;
  meaning: string;
  definition: string;
  synonyms: string[];
  antonyms: string[];
  example: string;
  source: 'built-in' | 'imported';
};

export type QuizRecord = {
  id: string;
  date: string;
  mode: string;
  total: number;
  correct: number;
};

export type UserProgress = {
  answered: number;
  correct: number;
  incorrectIds: string[];
  bookmarkedIds: string[];
  importedWords: VocabularyWord[];
  history: QuizRecord[];
  lastQuizDate: string | null;
};

export type QuizQuestion = {
  word: VocabularyWord;
  options: string[];
};
