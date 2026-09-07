import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, ContentfulClientApi } from 'contentful';
import {
  createClient as createManagementClient,
  PlainClientAPI,
} from 'contentful-management';
import { SheetsRepository } from '../interfaces/sheets-repository.interface';
import {
  ContentfulManagementSheetFields,
  SheetSkeleton,
} from '../interfaces/contentful-sheet.interface';
import { CreateSheetInput } from '../dto/create-sheet.input';
import { UpdateSheetInput } from '../dto/update-sheet.input';
import { Sheet } from '../entities/sheet.entity';
import { SheetMapper } from '../mappers/sheet.mapper';

@Injectable()
export class ContentfulSheetsRepository implements SheetsRepository {
  private readonly client: ContentfulClientApi<undefined>;
  private readonly cmaClient: PlainClientAPI;

  constructor(private readonly configService: ConfigService) {
    const space = this.configService.getOrThrow<string>('contentful.spaceId');
    const accessToken = this.configService.getOrThrow<string>(
      'contentful.accessToken',
    );
    this.client = createClient({ space, accessToken });

    const cmaToken = this.configService.getOrThrow<string>(
      'contentful.cmaToken',
    );
    this.cmaClient = createManagementClient(
      { accessToken: cmaToken },
      { defaults: { spaceId: space, environmentId: 'master' } },
    );
  }

  async findAll(): Promise<Sheet[]> {
    const response = await this.client.getEntries<SheetSkeleton>({
      content_type: 'sheet',
    });
    return response.items.map((item) => SheetMapper.fromContentful(item));
  }

  async findOne(id: string): Promise<Sheet> {
    const entry = await this.client.getEntry<SheetSkeleton>(id);
    return SheetMapper.fromContentful(entry);
  }

  async findByIds(ids: string[]): Promise<Sheet[]> {
    const response = await this.client.getEntries<SheetSkeleton>({
      content_type: 'sheet',
      'sys.id[in]': ids,
    });
    return response.items.map((item) => SheetMapper.fromContentful(item));
  }

  async create(createSheetDto: CreateSheetInput): Promise<Sheet> {
    const created =
      await this.cmaClient.entry.create<ContentfulManagementSheetFields>(
        { contentTypeId: 'sheet' },
        { fields: SheetMapper.toCreateContentful(createSheetDto) },
      );
    const published = await this.cmaClient.entry.publish(
      { entryId: created.sys.id },
      created,
    );
    return SheetMapper.fromContentfulManagement(published);
  }

  async update(id: string, updateSheetDto: UpdateSheetInput): Promise<Sheet> {
    const entry =
      await this.cmaClient.entry.get<ContentfulManagementSheetFields>({
        entryId: id,
      });
    const updated = await this.cmaClient.entry.update(
      { entryId: id },
      {
        ...entry,
        fields: {
          ...entry.fields,
          ...SheetMapper.toUpdateContentful(updateSheetDto),
        },
      },
    );
    const published = await this.cmaClient.entry.publish(
      { entryId: updated.sys.id },
      updated,
    );
    return SheetMapper.fromContentfulManagement(published);
  }

  async remove(id: string): Promise<boolean> {
    await this.cmaClient.entry.unpublish({ entryId: id });
    await this.cmaClient.entry.delete({ entryId: id });
    return true;
  }
}
