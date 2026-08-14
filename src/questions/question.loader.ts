import { Injectable, Scope } from '@nestjs/common';
import { Question } from './entities/question.entity';
import DataLoader from 'dataloader';
import { QuestionsService } from './questions.service';

@Injectable({ scope: Scope.REQUEST })
export class QuestionsLoader {
  public readonly loader: DataLoader<string, Question[]>;

  constructor(private readonly questionsService: QuestionsService) {
    this.loader = new DataLoader(async (ids: readonly string[]) => {
      const questions = await this.questionsService.findByQuizIds(
        ids as string[],
      );

      const questionsMap = questions.reduce((map, question) => {
        const existing = map.get(question.quizId) ?? [];
        existing.push(question);
        map.set(question.quizId, existing);
        return map;
      }, new Map<string, Question[]>());

      return ids.map((id) => questionsMap.get(id) ?? []);
    });
  }
}
