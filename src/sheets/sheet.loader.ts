import { Injectable, Scope } from '@nestjs/common';
import { Sheet } from './entities/sheet.entity';
import { SheetsService } from './sheets.service';
import DataLoader from 'dataloader';

@Injectable({ scope: Scope.REQUEST })
export class SheetLoader {
  public readonly loader: DataLoader<string, Sheet | null>;

  constructor(private readonly sheetsService: SheetsService) {
    this.loader = new DataLoader(async (ids: readonly string[]) => {
      const sheets = await this.sheetsService.findByIds(ids as string[]);
      const sheetMap = new Map(sheets.map((sheet) => [sheet.id, sheet]));
      return ids.map((id) => sheetMap.get(id) ?? null);
    });
  }
}
