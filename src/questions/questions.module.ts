import { Module } from '@nestjs/common';
import { QuestionsService } from './questions.service';
import { QuestionsResolver } from './questions.resolver';
import { QuizzesModule } from '../quizzes/quizzes.module';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule, QuizzesModule],
  providers: [QuestionsResolver, QuestionsService],
})
export class QuestionsModule {}
