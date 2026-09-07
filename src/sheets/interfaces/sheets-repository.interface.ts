import { CreateSheetInput } from '../dto/create-sheet.input';
import { UpdateSheetInput } from '../dto/update-sheet.input';
import { Sheet } from '../entities/sheet.entity';

export interface SheetsRepository {
  create(createSheetDto: CreateSheetInput): Promise<Sheet>;
  findAll(): Promise<Sheet[]>;
  findOne(id: string): Promise<Sheet>;
  findByIds(ids: string[]): Promise<Sheet[]>;
  update(id: string, updateSheetDto: UpdateSheetInput): Promise<Sheet>;
  remove(id: string): Promise<boolean>;
}

export const SHEETS_REPOSITORY = 'SHEETS_REPOSITORY';
