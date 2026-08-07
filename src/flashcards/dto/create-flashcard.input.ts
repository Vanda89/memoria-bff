import { InputType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class CreateFlashcardInput {
  @Field(() => ID)
  @IsString()
  @IsNotEmpty()
  sheetId: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  question: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  answer: string;
}
