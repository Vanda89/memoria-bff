import { Injectable, Logger } from '@nestjs/common';
import { CreateFlashcardInput } from './dto/create-flashcard.input';
import { UpdateFlashcardInput } from './dto/update-flashcard.input';
import { catchError, firstValueFrom } from 'rxjs';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { Flashcard } from './entities/flashcard.entity';
import { StrapiResponse } from '../strapi/strapi-response.interface';
import { AxiosError } from 'axios';
import { StrapiFlashcard } from './interfaces/strapi-flashcard.interface';
import { FlashcardMapper } from './mappers/flashcard.mapper';

@Injectable()
export class FlashcardsService {
  private readonly logger = new Logger(FlashcardsService.name);
  private readonly resourceUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.resourceUrl = `${this.configService.getOrThrow('strapi.url')}/flashcards`;
  }

  async create(createFlashcardDto: CreateFlashcardInput): Promise<Flashcard> {
    const {
      data: { data: flashcard },
    } = await firstValueFrom(
      this.httpService
        .post<StrapiResponse<StrapiFlashcard>>(
          `${this.resourceUrl}?populate=sheet`,
          { data: FlashcardMapper.toCreateStrapi(createFlashcardDto) },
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
    return FlashcardMapper.fromStrapi(flashcard);
  }

  async findAll(): Promise<Flashcard[]> {
    const response = await firstValueFrom(
      this.httpService
        .get<StrapiResponse<StrapiFlashcard[]>>(
          `${this.resourceUrl}?populate=sheet`,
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
    return response.data.data.map((flashcard) =>
      FlashcardMapper.fromStrapi(flashcard),
    );
  }

  async findOne(id: string): Promise<Flashcard> {
    const response = await firstValueFrom(
      this.httpService
        .get<StrapiResponse<StrapiFlashcard>>(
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
    return FlashcardMapper.fromStrapi(response.data.data);
  }

  async update(
    id: string,
    updateFlashcardDto: UpdateFlashcardInput,
  ): Promise<Flashcard> {
    const {
      data: { data: flashcard },
    } = await firstValueFrom(
      this.httpService
        .put<StrapiResponse<StrapiFlashcard>>(
          `${this.resourceUrl}/${id}?populate=sheet`,
          { data: FlashcardMapper.toUpdateStrapi(updateFlashcardDto) },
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
    return FlashcardMapper.fromStrapi(flashcard);
  }

  async remove(id: string): Promise<boolean> {
    await firstValueFrom(
      this.httpService
        .delete<StrapiResponse<StrapiFlashcard>>(`${this.resourceUrl}/${id}`)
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
}
