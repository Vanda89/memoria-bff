import { Args, Mutation, Resolver, Query, ID } from '@nestjs/graphql';
import { Sheet } from './entities/sheet.entity';
import { CreateSheetInput } from './dto/create-sheet.input';
import { SheetsService } from './sheets.service';
import { UpdateSheetInput } from './dto/update-sheet.input';

@Resolver(() => Sheet)
export class SheetsResolver {
  constructor(private readonly sheetsService: SheetsService) {}

  @Mutation(() => Sheet)
  createSheet(@Args('createSheetInput') createSheetDto: CreateSheetInput) {
    return this.sheetsService.create(createSheetDto);
  }

  @Query(() => [Sheet], { name: 'sheets' })
  findAll(): Promise<Sheet[]> {
    return this.sheetsService.findAll();
  }

  @Query(() => Sheet, { name: 'sheet' })
  findOne(@Args('id', { type: () => ID }) id: string) {
    return this.sheetsService.findOne(id);
  }

  @Mutation(() => Sheet)
  updateSheet(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateSheetInput') updateSheetDto: UpdateSheetInput,
  ) {
    return this.sheetsService.update(id, updateSheetDto);
  }

  @Mutation(() => Boolean)
  removeSheet(@Args('id', { type: () => ID }) id: string) {
    return this.sheetsService.remove(id);
  }
}
