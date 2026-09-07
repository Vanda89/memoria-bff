import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { CreateSheetInput } from '../dto/create-sheet.input';
import { Sheet } from '../entities/sheet.entity';
import { catchError, firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';
import { ConfigService } from '@nestjs/config';
import { StrapiResponse } from '../../strapi/strapi-response.interface';
import { UpdateSheetInput } from '../dto/update-sheet.input';
import { StrapiSheet } from '../interfaces/strapi-sheet.interface';
import { SheetMapper } from '../mappers/sheet.mapper';
import qs from 'qs';
import { SheetsRepository } from '../interfaces/sheets-repository.interface';

@Injectable()
export class StrapiSheetsRepository implements SheetsRepository {
  private readonly logger = new Logger(StrapiSheetsRepository.name);
  private readonly resourceUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.resourceUrl = `${this.configService.getOrThrow('strapi.url')}/sheets`;
  }

  async create(createSheetDto: CreateSheetInput): Promise<Sheet> {
    const {
      data: { data: sheet },
    } = await firstValueFrom(
      this.httpService
        .post<StrapiResponse<StrapiSheet>>(this.resourceUrl, {
          data: createSheetDto,
        })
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
    return SheetMapper.fromStrapi(sheet);
  }

  async findAll(): Promise<Sheet[]> {
    const response = await firstValueFrom(
      this.httpService
        .get<StrapiResponse<StrapiSheet[]>>(this.resourceUrl)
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
    return response.data.data.map((sheet) => SheetMapper.fromStrapi(sheet));
  }

  async findOne(id: string): Promise<Sheet> {
    const response = await firstValueFrom(
      this.httpService
        .get<StrapiResponse<StrapiSheet>>(`${this.resourceUrl}/${id}`)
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
    return SheetMapper.fromStrapi(response.data.data);
  }

  async findByIds(ids: string[]): Promise<Sheet[]> {
    const query = qs.stringify(
      { filters: { documentId: { $in: ids } } },
      { encodeValuesOnly: true },
    );
    const response = await firstValueFrom(
      this.httpService
        .get<StrapiResponse<StrapiSheet[]>>(`${this.resourceUrl}?${query}`)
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
    return response.data.data.map((sheet) => SheetMapper.fromStrapi(sheet));
  }

  async update(id: string, updateSheetDto: UpdateSheetInput): Promise<Sheet> {
    const {
      data: { data: sheet },
    } = await firstValueFrom(
      this.httpService
        .put<StrapiResponse<StrapiSheet>>(`${this.resourceUrl}/${id}`, {
          data: updateSheetDto,
        })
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
    return SheetMapper.fromStrapi(sheet);
  }

  async remove(id: string): Promise<boolean> {
    await firstValueFrom(
      this.httpService
        .delete<StrapiResponse<StrapiSheet>>(`${this.resourceUrl}/${id}`)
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
