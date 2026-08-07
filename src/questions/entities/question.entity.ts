import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class Question {
  @Field(() => ID)
  id: string;

  @Field(() => ID)
  quizId: string;

  @Field()
  question: string;

  @Field()
  correctAnswer: string;

  @Field(() => [String])
  choices: string[];
}
