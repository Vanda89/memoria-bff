import { Quiz } from '../entities/quiz.entity';

export interface StrapiQuiz {
  map(
    fromStrapi: (raw: StrapiQuiz) => Quiz,
  ):
    | import('../entities/quiz.entity').Quiz[]
    | PromiseLike<import('../entities/quiz.entity').Quiz[]>;
  id: number;
  documentId: string;
  title: string;
  sheet?: {
    id: number;
    documentId: string;
  } | null;
}
