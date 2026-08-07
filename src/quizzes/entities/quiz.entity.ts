import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class Quiz {
  @Field(() => ID)
  id: string;

  @Field(() => ID)
  sheetId: string;

  @Field()
  title: string;
}
