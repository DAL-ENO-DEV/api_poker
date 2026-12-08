import { IsNumber, IsString } from 'class-validator';

export class PartyTableDto {
  @IsString({ always: true })
  name: string;

  @IsNumber()
  nb_players: number = 0;

  @IsNumber()
  nb_max_players: number = 5;
}
