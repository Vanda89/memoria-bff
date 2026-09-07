import { Injectable, Inject } from '@nestjs/common';
import { SHEETS_REPOSITORY } from './interfaces/sheets-repository.interface';
import type { SheetsRepository } from './interfaces/sheets-repository.interface';
import { CreateSheetInput } from './dto/create-sheet.input';
import { Sheet } from './entities/sheet.entity';
import { UpdateSheetInput } from './dto/update-sheet.input';

@Injectable()
export class SheetsService {
  constructor(
    @Inject(SHEETS_REPOSITORY)
    private readonly repository: SheetsRepository,
  ) {}

  create(createSheetDto: CreateSheetInput): Promise<Sheet> {
    return this.repository.create(createSheetDto);
  }
  findAll(): Promise<Sheet[]> {
    return this.repository.findAll();
  }
  findOne(id: string): Promise<Sheet> {
    return this.repository.findOne(id);
  }
  findByIds(ids: string[]): Promise<Sheet[]> {
    return this.repository.findByIds(ids);
  }
  update(id: string, updateSheetDto: UpdateSheetInput): Promise<Sheet> {
    return this.repository.update(id, updateSheetDto);
  }
  remove(id: string): Promise<boolean> {
    return this.repository.remove(id);
  }
}
