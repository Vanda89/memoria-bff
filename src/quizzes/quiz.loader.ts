import { Injectable, Scope } from '@nestjs/common';
import DataLoader from 'dataloader';
import { QuizzesService } from './quizzes.service';
import { Quiz } from './entities/quiz.entity';

@Injectable({ scope: Scope.REQUEST })
export class QuizLoader {
  public readonly loader: DataLoader<string, Quiz | null>;

  constructor(private readonly quizzesService: QuizzesService) {
    this.loader = new DataLoader(async (ids: readonly string[]) => {
      const quizzes = await this.quizzesService.findByIds(ids as string[]);
      const quizMap = new Map(quizzes.map((quiz) => [quiz.id, quiz]));
      return ids.map((id) => quizMap.get(id) ?? null);
    });
  }
}
