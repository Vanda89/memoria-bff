import { forwardRef, Module } from '@nestjs/common';
import { QuestionsService } from './questions.service';
import { QuestionsResolver } from './questions.resolver';
import { QuizzesModule } from '../quizzes/quizzes.module';
import { HttpModule } from '@nestjs/axios';
import { QuestionsLoader } from './question.loader';

@Module({
  imports: [HttpModule, forwardRef(() => QuizzesModule)],
  exports: [QuestionsService, QuestionsLoader],
  providers: [QuestionsResolver, QuestionsService, QuestionsLoader],
})
export class QuestionsModule {}
