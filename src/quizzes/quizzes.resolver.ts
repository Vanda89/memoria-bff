import {
  Resolver,
  Query,
  Mutation,
  Args,
  ID,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { QuizzesService } from './quizzes.service';
import { Quiz } from './entities/quiz.entity';
import { CreateQuizInput } from './dto/create-quiz.input';
import { UpdateQuizInput } from './dto/update-quiz.input';
import { SheetLoader } from '../sheets/sheet.loader';
import { Sheet } from '../sheets/entities/sheet.entity';
import { Question } from 'src/questions/entities/question.entity';
import { QuestionsLoader } from 'src/questions/question.loader';

@Resolver(() => Quiz)
export class QuizzesResolver {
  constructor(
    private readonly quizzesService: QuizzesService,
    private readonly sheetLoader: SheetLoader,
    private readonly questionLoader: QuestionsLoader,
  ) {}

  @Mutation(() => Quiz)
  createQuiz(
    @Args('createQuizInput') createQuizInput: CreateQuizInput,
  ): Promise<Quiz> {
    return this.quizzesService.create(createQuizInput);
  }

  @Query(() => [Quiz], { name: 'quizzes' })
  findAll(): Promise<Quiz[]> {
    return this.quizzesService.findAll();
  }

  @Query(() => Quiz, { name: 'quiz' })
  findOne(@Args('id', { type: () => ID }) id: string): Promise<Quiz> {
    return this.quizzesService.findOne(id);
  }

  @Mutation(() => Quiz)
  updateQuiz(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateQuizInput') updateQuizInput: UpdateQuizInput,
  ): Promise<Quiz> {
    return this.quizzesService.update(id, updateQuizInput);
  }

  @Mutation(() => Boolean)
  removeQuiz(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.quizzesService.remove(id);
  }

  @ResolveField(() => Sheet, { nullable: true })
  sheet(@Parent() quiz: Quiz): Promise<Sheet | null> {
    return this.sheetLoader.loader.load(quiz.sheetId);
  }

  @ResolveField(() => [Question])
  questions(@Parent() quiz: Quiz): Promise<Question[]> {
    return this.questionLoader.loader.load(quiz.id);
  }
}
