import { Module } from '@nestjs/common';
import { CardsService } from './cards.service';
import { CardsController } from './cards.controller';
import { DeckService } from './deck.service';

@Module({
  providers: [CardsService, DeckService],
  controllers: [CardsController],
})
export class CardsModule {}
