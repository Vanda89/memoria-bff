import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { SheetsService } from './sheets.service';
import { SheetsResolver } from './sheets.resolver';
import { SheetLoader } from './sheet.loader';

@Module({
  imports: [HttpModule],
  controllers: [],
  exports: [SheetsService, SheetLoader],
  providers: [SheetsService, SheetsResolver, SheetLoader],
})
export class SheetsModule {}
