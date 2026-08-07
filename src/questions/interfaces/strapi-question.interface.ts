export interface StrapiQuestion {
  id: number;
  documentId: string;
  question: string;
  correct_answer: string;
  choices: {
    id: number;
    text: string;
  }[];
  quiz?: {
    id: number;
    documentId: string;
  } | null;
}
