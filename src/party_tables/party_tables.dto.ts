import { IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PartyTableDto {
  @ApiProperty({
    description: 'le nom de la table de jeu',
  })
  @IsString({ always: true })
  name: string;

  @ApiProperty({
    description: 'le nombre de joueurs actuellement à la table',
    minimum: 0,
  })
  @IsNumber()
  nb_players: number = 0;

  @ApiProperty({
    description: 'le nombre maximum de joueurs à la table',
    minimum: 2,
    maximum: 5,
  })
  @IsNumber()
  nb_max_players: number = 5;
}
