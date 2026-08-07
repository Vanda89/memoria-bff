import { CreateQuizInput } from './create-quiz.input';
import { InputType, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateQuizInput extends PartialType(CreateQuizInput) {}
