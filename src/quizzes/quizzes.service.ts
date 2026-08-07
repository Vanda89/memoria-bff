import { Injectable, Logger } from '@nestjs/common';
import { CreateQuizInput } from './dto/create-quiz.input';
import { UpdateQuizInput } from './dto/update-quiz.input';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { catchError, firstValueFrom } from 'rxjs';
import { StrapiResponse } from '../strapi/strapi-response.interface';
import { AxiosError } from 'axios';
import { Quiz } from './entities/quiz.entity';
import { StrapiQuiz } from './interfaces/strapi-quiz.interface';
import { QuizMapper } from './mappers/quiz.mapper';
import qs from 'qs';

@Injectable()
export class QuizzesService {
  private readonly logger = new Logger(QuizzesService.name);
  private readonly resourceUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.resourceUrl = `${this.configService.getOrThrow('strapi.url')}/quizzes`;
  }

  async create(createQuizDto: CreateQuizInput): Promise<Quiz> {
    const {
      data: { data: quiz },
    } = await firstValueFrom(
      this.httpService
        .post<StrapiResponse<StrapiQuiz>>(
          `${this.resourceUrl}?populate=sheet`,
          { data: QuizMapper.toCreateStrapi(createQuizDto) },
        )
        .pipe(
          catchError((error: AxiosError) => {
            if (error.response) {
              this.logger.error(error.response.data);
              throw new Error(error.message);
            }
            throw error;
          }),
        ),
    );
    return QuizMapper.fromStrapi(quiz);
  }

  async findAll(): Promise<Quiz[]> {
    const response = await firstValueFrom(
      this.httpService
        .get<StrapiResponse<StrapiQuiz[]>>(`${this.resourceUrl}?populate=sheet`)
        .pipe(
          catchError((error: AxiosError) => {
            if (error.response) {
              this.logger.error(error.response.data);
              throw new Error(error.message);
            }
            throw error;
          }),
        ),
    );
    return response.data.data.map((quiz) => QuizMapper.fromStrapi(quiz));
  }

  async findOne(id: string): Promise<Quiz> {
    const response = await firstValueFrom(
      this.httpService
        .get<StrapiResponse<StrapiQuiz>>(
          `${this.resourceUrl}/${id}?populate=sheet`,
        )
        .pipe(
          catchError((error: AxiosError) => {
            if (error.response) {
              this.logger.error(error.response.data);
              throw new Error(error.message);
            }
            throw error;
          }),
        ),
    );
    return QuizMapper.fromStrapi(response.data.data);
  }

  async update(id: string, updateQuizDto: UpdateQuizInput): Promise<Quiz> {
    const {
      data: { data: quiz },
    } = await firstValueFrom(
      this.httpService
        .put<StrapiResponse<StrapiQuiz>>(
          `${this.resourceUrl}/${id}?populate=sheet`,
          { data: QuizMapper.toUpdateStrapi(updateQuizDto) },
        )
        .pipe(
          catchError((error: AxiosError) => {
            if (error.response) {
              this.logger.error(error.response.data);
              throw new Error(error.message);
            }
            throw error;
          }),
        ),
    );
    return QuizMapper.fromStrapi(quiz);
  }

  async remove(id: string): Promise<boolean> {
    await firstValueFrom(
      this.httpService
        .delete<StrapiResponse<StrapiQuiz>>(`${this.resourceUrl}/${id}`)
        .pipe(
          catchError((error: AxiosError) => {
            if (error.response) {
              this.logger.error(error.response.data);
              throw new Error(error.message);
            }
            throw error;
          }),
        ),
    );
    return true;
  }

  async findByIds(ids: string[]): Promise<Quiz[]> {
    const query = qs.stringify(
      { filters: { documentId: { $in: ids } } },
      { encodeValuesOnly: true },
    );
    const response = await firstValueFrom(
      this.httpService
        .get<StrapiResponse<StrapiQuiz[]>>(`${this.resourceUrl}?${query}`)
        .pipe(
          catchError((error: AxiosError) => {
            if (error.response) {
              this.logger.error(error.response.data);
              throw new Error(error.message);
            }
            throw error;
          }),
        ),
    );
    return response.data.data.map((quiz) => QuizMapper.fromStrapi(quiz));
  }
}
