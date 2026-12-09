import { Injectable } from '@nestjs/common';

type Cards = {
  valeur: number;
  couleur: string;
};

const forme = ['carreau', 'coeur', 'pique', 'trefle'];

let list_card: Cards[] = [];

for (let i = 0; i < forme.length; i++) {
  for (let j = 2; j <= 14; j++) {
    list_card.push({ valeur: j, couleur: forme[i] });
  }
}

@Injectable()
export class CardsService {
  list_card: Cards[];
  constructor() {
    this.list_card = list_card;
  }
}

// @Injectable()
// export class CardsServices {
//   list_card: Cards[];
//   constructor() {
//     this.list_card = [
//       { valeur: 2, couleur: 'carreau' },
//       { valeur: 3, couleur: 'carreau' },
//       { valeur: 2, couleur: 'coeur' },
//       { valeur: 3, couleur: 'coeur' },
//       // ...
//     ];
//   }
// }
