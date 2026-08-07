import { Field, InputType } from '@nestjs/graphql';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { Difficulty, Level, Subject } from '../entities/sheet.entity';
import { GraphQLJSON } from '../../strapi/json.scalar';

@InputType()
export class CreateSheetInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  title: string;

  @Field(() => GraphQLJSON)
  content: unknown;

  @Field(() => Subject)
  @IsEnum(Subject)
  subject: Subject;

  @Field(() => Level)
  @IsEnum(Level)
  level: Level;

  @Field(() => Difficulty)
  @IsEnum(Difficulty)
  difficulty: Difficulty;
}
