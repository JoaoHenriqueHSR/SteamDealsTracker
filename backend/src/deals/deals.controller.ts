import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DealsService } from './deals.service';
import { SteamDeal } from './deals.interface';

@Controller('deals')
export class DealsController {
  constructor(private readonly dealsService: DealsService) { }

  @Get()
  findAll(): Promise<SteamDeal[]> {
    return this.dealsService.getBrazilianPrice();
  }

}
