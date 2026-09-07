import { Entry, EntryFieldTypes } from 'contentful';
import { EntryProps } from 'contentful-management';

export interface SheetSkeleton {
  contentTypeId: 'sheet';
  fields: {
    title: EntryFieldTypes.Text;
    content: EntryFieldTypes.RichText;
    subject: EntryFieldTypes.Text;
    level: EntryFieldTypes.Text;
    difficulty: EntryFieldTypes.Text;
  };
}

export type ContentfulSheet = Entry<SheetSkeleton, undefined>;

export interface ContentfulManagementSheetFields {
  title: { 'en-US': string };
  content: { 'en-US': unknown };
  subject: { 'en-US': string };
  level: { 'en-US': string };
  difficulty: { 'en-US': string };
}

export type ContentfulManagementSheet =
  EntryProps<ContentfulManagementSheetFields>;
