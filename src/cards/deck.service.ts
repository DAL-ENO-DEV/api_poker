import { Injectable } from '@nestjs/common';
import { CardsService, Cards } from './cards.service';
import { ApiOperation } from '@nestjs/swagger';

@Injectable()
export class DeckService {
  constructor(private readonly cardsService: CardsService) {}

  @ApiOperation({ summary: 'Créer un deck de cartes' })
  createDeck(): Cards[] {
    return this.cardsService.getAllCards();
  }

  @ApiOperation({ summary: 'Mélanger un deck de cartes' })
  melangeDeck(deck: Cards[]): Cards[] {
    // voir ficheryates
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }

  // commence avec 2/5 cartes, peut varier la pioche apres
  @ApiOperation({ summary: 'Piocher 1 carte d un deck' })
  piocheCarte(deck: Cards[]): Cards | undefined {
    return deck.pop();
  }

  @ApiOperation({ summary: 'Créer un deck mélangé' })
  createMelangeDeck(): Cards[] {
    const deck = this.createDeck();
    return this.melangeDeck(deck);
  }
}
