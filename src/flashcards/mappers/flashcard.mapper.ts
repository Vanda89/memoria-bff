import { Flashcard } from '../entities/flashcard.entity';
import { CreateFlashcardInput } from '../dto/create-flashcard.input';
import { UpdateFlashcardInput } from '../dto/update-flashcard.input';
import { StrapiFlashcard } from '../interfaces/strapi-flashcard.interface';

export const FlashcardMapper = {
  fromStrapi(raw: StrapiFlashcard): Flashcard {
    return {
      id: raw.documentId,
      sheetId: raw.sheet?.documentId ?? '',
      question: raw.question,
      answer: raw.answer,
    };
  },

  toCreateStrapi(dto: CreateFlashcardInput): Record<string, unknown> {
    return {
      question: dto.question,
      answer: dto.answer,
      sheet: dto.sheetId,
    };
  },

  toUpdateStrapi(dto: UpdateFlashcardInput): Record<string, unknown> {
    const payload: Record<string, unknown> = {};
    if (dto.question !== undefined) payload.question = dto.question;
    if (dto.answer !== undefined) payload.answer = dto.answer;
    if (dto.sheetId !== undefined) payload.sheet = dto.sheetId;
    return payload;
  },
};
