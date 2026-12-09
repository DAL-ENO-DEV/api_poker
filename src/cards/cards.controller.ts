import { Controller, Get } from '@nestjs/common';
import { CardsService } from './cards.service';
import { DeckService } from './deck.service';

@Controller()
export class CardsController {
  constructor(private readonly deckService: DeckService) {}

  @Get('deck')
  createDeck() {
    return this.deckService.createDeck();
  }

  @Get('deckmelange')
  createMelangeDeck() {
    return this.deckService.createMelangeDeck();
  }
}
