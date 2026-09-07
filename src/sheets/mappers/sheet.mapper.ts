import { Difficulty, Level, Sheet, Subject } from '../entities/sheet.entity';
import { StrapiSheet } from '../interfaces/strapi-sheet.interface';
import {
  ContentfulManagementSheet,
  ContentfulManagementSheetFields,
  ContentfulSheet,
} from '../interfaces/contentful-sheet.interface';
import { CreateSheetInput } from '../dto/create-sheet.input';
import { UpdateSheetInput } from '../dto/update-sheet.input';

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

  fromContentful(raw: ContentfulSheet): Sheet {
    return {
      id: raw.sys.id,
      title: raw.fields.title,
      content: raw.fields.content,
      subject: raw.fields.subject as Subject,
      level: raw.fields.level as Level,
      difficulty: raw.fields.difficulty as Difficulty,
    };
  },

  fromContentfulManagement(raw: ContentfulManagementSheet): Sheet {
    return {
      id: raw.sys.id,
      title: raw.fields.title['en-US'],
      content: raw.fields.content['en-US'],
      subject: raw.fields.subject['en-US'] as Subject,
      level: raw.fields.level['en-US'] as Level,
      difficulty: raw.fields.difficulty['en-US'] as Difficulty,
    };
  },

  toCreateContentful(dto: CreateSheetInput): ContentfulManagementSheetFields {
    return {
      title: { 'en-US': dto.title },
      content: { 'en-US': dto.content },
      subject: { 'en-US': dto.subject },
      level: { 'en-US': dto.level },
      difficulty: { 'en-US': dto.difficulty },
    };
  },

  toUpdateContentful(dto: UpdateSheetInput): Record<string, unknown> {
    const payload: Record<string, unknown> = {};
    if (dto.title !== undefined) payload.title = { 'en-US': dto.title };
    if (dto.content !== undefined) payload.content = { 'en-US': dto.content };
    if (dto.subject !== undefined) payload.subject = { 'en-US': dto.subject };
    if (dto.level !== undefined) payload.level = { 'en-US': dto.level };
    if (dto.difficulty !== undefined)
      payload.difficulty = { 'en-US': dto.difficulty };
    return payload;
  },
};
