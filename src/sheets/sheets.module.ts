import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { SheetsService } from './sheets.service';
import { SheetsResolver } from './sheets.resolver';
import { SheetLoader } from './sheet.loader';
import { StrapiSheetsRepository } from './repositories/strapi-sheets.repository';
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
      useClass: StrapiSheetsRepository,
    },
  ],
})
export class SheetsModule {}
