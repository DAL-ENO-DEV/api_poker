import { Injectable } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';

export class Cards {
  @ApiProperty({
    description:
      'valeur de points de la carte : 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14',
    example: 2,
  })
  valeur: number;
  @ApiProperty({
    description: 'couleur de la carte :carreau, coeur, pique, trefle',
    example: 'pique',
    type: 'string',
  })
  couleur: string;
}

const forme = ['carreau', 'coeur', 'pique', 'trefle'];

let list_card: Cards[] = [];

for (let i = 0; i < forme.length; i++) {
  for (let j = 2; j <= 14; j++) {
    list_card.push({ valeur: j, couleur: forme[i] });
  }
}

@Injectable()
export class CardsService {
  getAllCards(): Cards[] {
    return list_card;
  }
}
