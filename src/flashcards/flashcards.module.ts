import { Module } from '@nestjs/common';
import { FlashcardsService } from './flashcards.service';
import { FlashcardsResolver } from './flashcards.resolver';
import { HttpModule } from '@nestjs/axios';
import { SheetsModule } from '../sheets/sheets.module';

@Module({
  imports: [HttpModule, SheetsModule],
  providers: [FlashcardsResolver, FlashcardsService],
})
export class FlashcardsModule {}
