import { Injectable } from '@nestjs/common';

type PartyTable = {
  id: number;
  name: string;
  nb_players: number;
  nb_max_players: number;
};
@Injectable()
export class PartyTablesService {
  list_of_party_tables: PartyTable[];
  constructor() {
    this.list_of_party_tables = [
      { id: 1, name: 'Table 1', nb_players: 2, nb_max_players: 5 },
      { id: 2, name: 'Table 2', nb_players: 3, nb_max_players: 5 },
      { id: 3, name: 'Table 3', nb_players: 2, nb_max_players: 5 },
    ];
  }

  getPartyOneTable(id: number) {
    let filteredTables = this.list_of_party_tables.filter(
      (table) => table.id === id,
    );
    if (filteredTables.length > 0) {
      return filteredTables[0];
    }
    return '❌ Erreur 404 - Table introuvable ... ';
  }

  createTable(
    name: string,
    nb_max_players: number = 5,
    nb_players: number = 0,
  ) {
    this.list_of_party_tables.push({
      id: this.list_of_party_tables.length + 1,
      name: name,
      nb_players: nb_players,
      nb_max_players: nb_max_players,
    });
  }

  rejoindreTable(id: number, user: any) {
    let filteredTables = this.list_of_party_tables.filter(
      (table) => table.id === id,
    );
    if (filteredTables.length > 0) {
      const table = filteredTables[0];

      if (table.nb_players < table.nb_max_players) {
        table.nb_players++;
        return `✅ ${user.username} a rejoint la table ${table.name} !`;
      }
      return `❌ La table ${table.name} est pleine !`;
    }
    return '❌ Erreur 404 - Table introuvable ... ';
  }
}
