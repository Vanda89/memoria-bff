import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { SheetsService } from './sheets.service';
import { SheetsResolver } from './sheets.resolver';
import { SheetLoader } from './sheet.loader';
import { ContentfulSheetsRepository } from './repositories/contentful-sheets.repository';
import { SHEETS_REPOSITORY } from './interfaces/sheets-repository.interface';

@Module({
  imports: [HttpModule],
  controllers: [],
  exports: [SheetsService, SheetLoader],
  providers: [
    SheetsService,
    SheetsResolver,
    SheetLoader,
    {
      provide: SHEETS_REPOSITORY,
      // Contentful actif pour Sheet (lecture seule tant que create/update/remove
      // ne sont pas branchés sur le CMA) — repasser sur StrapiSheetsRepository
      // au besoin, voir sheets/repositories/strapi-sheets.repository.ts
      useClass: ContentfulSheetsRepository,
    },
  ],
})
export class SheetsModule {}
