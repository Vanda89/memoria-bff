import { StrapiQuiz } from '../interfaces/strapi-quiz.interface';
import { Quiz } from '../entities/quiz.entity';
import { CreateQuizInput } from '../dto/create-quiz.input';
import { UpdateQuizInput } from '../dto/update-quiz.input';

export const QuizMapper = {
  fromStrapi(raw: StrapiQuiz): Quiz {
    return {
      id: raw.documentId,
      sheetId: raw.sheet?.documentId ?? '',
      title: raw.title,
    };
  },

  toCreateStrapi(dto: CreateQuizInput): Record<string, unknown> {
    return {
      sheet: dto.sheetId,
      title: dto.title,
    };
  },

  toUpdateStrapi(dto: UpdateQuizInput): Record<string, unknown> {
    const payload: Record<string, unknown> = {};
    if (dto.title !== undefined) payload.title = dto.title;
    if (dto.sheetId !== undefined) payload.sheet = dto.sheetId;
    return payload;
  },
};
