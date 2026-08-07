export interface StrapiFlashcard {
  id: number;
  documentId: string;
  question: string;
  answer: string;
  sheet?: {
    id: number;
    documentId: string;
  } | null;
}
