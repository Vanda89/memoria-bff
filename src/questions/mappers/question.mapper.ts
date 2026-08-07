import { StrapiQuestion } from '../interfaces/strapi-question.interface';
import { Question } from '../entities/question.entity';
import { CreateQuestionInput } from '../dto/create-question.input';
import { UpdateQuestionInput } from '../dto/update-question.input';

export const QuestionMapper = {
  fromStrapi(raw: StrapiQuestion): Question {
    return {
      id: raw.documentId,
      quizId: raw.quiz?.documentId ?? '',
      question: raw.question,
      correctAnswer: raw.correct_answer,
      choices: raw.choices.map((choice: { text: string }) => choice.text),
    };
  },

  toCreateStrapi(dto: CreateQuestionInput): Record<string, unknown> {
    return {
      quiz: dto.quizId,
      question: dto.question,
      correct_answer: dto.correctAnswer,
      choices: dto.choices.map((text) => ({ text })),
    };
  },

  toUpdateStrapi(dto: UpdateQuestionInput): Record<string, unknown> {
    const payload: Record<string, unknown> = {};
    if (dto.quizId !== undefined) payload.quiz = dto.quizId;
    if (dto.question !== undefined) payload.question = dto.question;
    if (dto.correctAnswer !== undefined)
      payload.correct_answer = dto.correctAnswer;
    if (dto.choices !== undefined)
      payload.choices = dto.choices.map((text) => ({ text }));
    return payload;
  },
};
