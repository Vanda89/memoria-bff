import {
  Resolver,
  Query,
  Mutation,
  Args,
  ID,
  Parent,
  ResolveField,
} from '@nestjs/graphql';
import { QuestionsService } from './questions.service';
import { Question } from './entities/question.entity';
import { CreateQuestionInput } from './dto/create-question.input';
import { UpdateQuestionInput } from './dto/update-question.input';
import { Quiz } from '../quizzes/entities/quiz.entity';
import { QuizLoader } from '../quizzes/quiz.loader';

@Resolver(() => Question)
export class QuestionsResolver {
  constructor(
    private readonly questionsService: QuestionsService,
    private readonly quizLoader: QuizLoader,
  ) {}

  @Mutation(() => Question)
  createQuestion(
    @Args('createQuestionInput') createQuestionInput: CreateQuestionInput,
  ): Promise<Question> {
    return this.questionsService.create(createQuestionInput);
  }

  @Query(() => [Question], { name: 'questions' })
  findAll(): Promise<Question[]> {
    return this.questionsService.findAll();
  }

  @Query(() => Question, { name: 'question' })
  findOne(@Args('id', { type: () => ID }) id: string): Promise<Question> {
    return this.questionsService.findOne(id);
  }

  @Mutation(() => Question)
  updateQuestion(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateQuestionInput') updateQuestionInput: UpdateQuestionInput,
  ): Promise<Question> {
    return this.questionsService.update(id, updateQuestionInput);
  }

  @Mutation(() => Boolean)
  removeQuestion(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.questionsService.remove(id);
  }

  @ResolveField(() => Quiz, { nullable: true })
  quiz(@Parent() question: Question): Promise<Quiz | null> {
    return this.quizLoader.loader.load(question.quizId);
  }
}
