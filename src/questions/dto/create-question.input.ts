import { InputType, Field, ID } from '@nestjs/graphql';
import { IsArray, IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class CreateQuestionInput {
  @Field(() => ID)
  @IsString()
  @IsNotEmpty()
  quizId: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  question: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  correctAnswer: string;

  @Field(() => [String])
  @IsArray()
  @IsString({ each: true })
  choices: string[];
}
