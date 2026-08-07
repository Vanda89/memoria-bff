import { Difficulty, Level, Sheet, Subject } from '../entities/sheet.entity';
import { StrapiSheet } from '../interfaces/strapi-sheet.interface';

export const SheetMapper = {
  fromStrapi(raw: StrapiSheet): Sheet {
    return {
      id: raw.documentId,
      title: raw.title,
      content: raw.content,
      subject: raw.subject as Subject,
      level: raw.level as Level,
      difficulty: raw.difficulty as Difficulty,
    };
  },
};
