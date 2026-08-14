import { Injectable, Logger } from '@nestjs/common';
import { CreateQuestionInput } from './dto/create-question.input';
import { UpdateQuestionInput } from './dto/update-question.input';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { catchError, firstValueFrom } from 'rxjs';
import { StrapiQuestion } from './interfaces/strapi-question.interface';
import { QuestionMapper } from './mappers/question.mapper';
import { StrapiResponse } from '../strapi/strapi-response.interface';
import { Question } from './entities/question.entity';
import { AxiosError } from 'axios';
import qs from 'qs';

@Injectable()
export class QuestionsService {
  private readonly logger = new Logger(QuestionsService.name);
  private readonly resourceUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.resourceUrl = `${this.configService.getOrThrow('strapi.url')}/questions`;
  }

  async create(createQuestionDto: CreateQuestionInput): Promise<Question> {
    const {
      data: { data: question },
    } = await firstValueFrom(
      this.httpService
        .post<StrapiResponse<StrapiQuestion>>(
          `${this.resourceUrl}?populate=quiz&populate=choices`,
          { data: QuestionMapper.toCreateStrapi(createQuestionDto) },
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
    return QuestionMapper.fromStrapi(question);
  }

  async findAll(): Promise<Question[]> {
    const response = await firstValueFrom(
      this.httpService
        .get<StrapiResponse<StrapiQuestion[]>>(
          `${this.resourceUrl}?populate=quiz&populate=choices`,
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
    return response.data.data.map((question) =>
      QuestionMapper.fromStrapi(question),
    );
  }

  async findOne(id: string): Promise<Question> {
    const response = await firstValueFrom(
      this.httpService
        .get<StrapiResponse<StrapiQuestion>>(
          `${this.resourceUrl}/${id}?populate=quiz&populate=choices`,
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
    return QuestionMapper.fromStrapi(response.data.data);
  }

  async update(
    id: string,
    updateQuestionDto: UpdateQuestionInput,
  ): Promise<Question> {
    const {
      data: { data: question },
    } = await firstValueFrom(
      this.httpService
        .put<StrapiResponse<StrapiQuestion>>(
          `${this.resourceUrl}/${id}?populate=quiz&populate=choices`,
          { data: QuestionMapper.toUpdateStrapi(updateQuestionDto) },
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
    return QuestionMapper.fromStrapi(question);
  }

  async remove(id: string): Promise<boolean> {
    await firstValueFrom(
      this.httpService
        .delete<StrapiResponse<StrapiQuestion>>(`${this.resourceUrl}/${id}`)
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

  async findByQuizIds(quizIds: string[]): Promise<Question[]> {
    const query = qs.stringify(
      {
        filters: { quiz: { documentId: { $in: quizIds } } },
      },
      { encodeValuesOnly: true },
    );
    const response = await firstValueFrom(
      this.httpService
        .get<StrapiResponse<StrapiQuestion[]>>(
          `${this.resourceUrl}?populate=quiz&populate=choices&${query}`,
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
    return response.data.data.map((question) =>
      QuestionMapper.fromStrapi(question),
    );
  }
}
