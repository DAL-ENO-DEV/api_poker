import {
  Controller,
  Get,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Param,
  Dependencies,
} from '@nestjs/common';
import { PartyTablesService } from './party_tables.service';
import { PartyTableDto } from './PartyTableDto.dto';

@Controller('party_tables')
@Dependencies(PartyTablesService)
export class PartyTablesController {
  //constructor(private readonly partyTablesService: PartyTablesService) {}
  partyTablesService: PartyTablesService;
  constructor(partyTablesService: PartyTablesService) {
    this.partyTablesService = partyTablesService;
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  findOne(@Param('id') id: number) {
    return this.partyTablesService.getPartyOneTable(id);
  }

  @Post()
  createOne(@Body() body: PartyTableDto) {
    return this.partyTablesService.createTable(
      body.name,
      body.nb_players,
      body.nb_max_players,
    );
  }

  @Get()
  findAll() {
    return this.partyTablesService.getAll();
  }
}
