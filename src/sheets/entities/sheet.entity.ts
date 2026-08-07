import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from '../../strapi/json.scalar';

export enum Subject {
  MATH = 'mathematics',
  HISTORY = 'history',
  GEOGRAPHY = 'geography',
  FRENCH = 'french',
  ENGLISH = 'english',
  SCIENCE = 'science',
  CODE = 'code',
}

export enum Level {
  PRIMARY = 'primary',
  MIDDLE_SCHOOL = 'middle_school',
  HIGH_SCHOOL = 'high_school',
  ADULT = 'adult',
}

export enum Difficulty {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard',
}

registerEnumType(Subject, { name: 'Subject' });
registerEnumType(Level, { name: 'Level' });
registerEnumType(Difficulty, { name: 'Difficulty' });

@ObjectType()
export class Sheet {
  @Field(() => ID)
  id: string;

  @Field()
  title: string;

  @Field(() => GraphQLJSON)
  content: unknown;

  @Field(() => Subject)
  subject: Subject;

  @Field(() => Difficulty)
  difficulty: Difficulty;

  @Field(() => Level)
  level: Level;
}
