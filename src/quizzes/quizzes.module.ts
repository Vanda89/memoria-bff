import { Module } from '@nestjs/common';
import { QuizzesService } from './quizzes.service';
import { QuizzesResolver } from './quizzes.resolver';
import { HttpModule } from '@nestjs/axios';
import { SheetsModule } from '../sheets/sheets.module';
import { QuizLoader } from './quiz.loader';

@Module({
  imports: [HttpModule, SheetsModule],
  exports: [QuizzesService, QuizLoader],
  providers: [QuizzesResolver, QuizzesService, QuizLoader],
})
export class QuizzesModule {}
