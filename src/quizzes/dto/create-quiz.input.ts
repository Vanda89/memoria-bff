import { InputType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class CreateQuizInput {
  @Field(() => ID)
  @IsString()
  @IsNotEmpty()
  sheetId: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  title: string;
}
