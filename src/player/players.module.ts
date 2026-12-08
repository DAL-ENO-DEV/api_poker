import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { Player } from '../entities/player.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Player])],
})
export class PlayersModule {}
