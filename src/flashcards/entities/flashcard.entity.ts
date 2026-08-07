import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class Flashcard {
  @Field(() => ID)
  id: string;

  @Field(() => ID)
  sheetId: string;

  @Field()
  question: string;

  @Field()
  answer: string;
}
