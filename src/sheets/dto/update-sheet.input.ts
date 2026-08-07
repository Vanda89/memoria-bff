import { InputType, PartialType } from '@nestjs/graphql';
import { CreateSheetInput } from './create-sheet.input';

@InputType()
export class UpdateSheetInput extends PartialType(CreateSheetInput) {}
