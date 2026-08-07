import { CreateFlashcardInput } from './create-flashcard.input';
import { InputType, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateFlashcardInput extends PartialType(CreateFlashcardInput) {}
