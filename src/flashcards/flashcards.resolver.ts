import {
  Resolver,
  Query,
  Mutation,
  Args,
  ID,
  Parent,
  ResolveField,
} from '@nestjs/graphql';
import { FlashcardsService } from './flashcards.service';
import { Flashcard } from './entities/flashcard.entity';
import { CreateFlashcardInput } from './dto/create-flashcard.input';
import { UpdateFlashcardInput } from './dto/update-flashcard.input';
import { SheetLoader } from '../sheets/sheet.loader';
import { Sheet } from '../sheets/entities/sheet.entity';

@Resolver(() => Flashcard)
export class FlashcardsResolver {
  constructor(
    private readonly flashcardsService: FlashcardsService,
    private readonly sheetLoader: SheetLoader,
  ) {}

  @Mutation(() => Flashcard)
  createFlashcard(
    @Args('createFlashcardInput') createFlashcardDto: CreateFlashcardInput,
  ): Promise<Flashcard> {
    return this.flashcardsService.create(createFlashcardDto);
  }

  @Query(() => [Flashcard], { name: 'flashcards' })
  findAll(): Promise<Flashcard[]> {
    return this.flashcardsService.findAll();
  }

  @Query(() => Flashcard, { name: 'flashcard' })
  findOne(@Args('id', { type: () => ID }) id: string): Promise<Flashcard> {
    return this.flashcardsService.findOne(id);
  }

  @Mutation(() => Flashcard)
  updateFlashcard(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateFlashcardInput') updateFlashcardDto: UpdateFlashcardInput,
  ): Promise<Flashcard> {
    return this.flashcardsService.update(id, updateFlashcardDto);
  }

  @Mutation(() => Boolean)
  removeFlashcard(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.flashcardsService.remove(id);
  }

  @ResolveField(() => Sheet, { nullable: true })
  sheet(@Parent() flashcard: Flashcard): Promise<Sheet | null> {
    return this.sheetLoader.loader.load(flashcard.sheetId);
  }
}
