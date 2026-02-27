import { Module } from '@nestjs/common';
import { DiscordService } from './discord.service';
import { DealsModule } from '../deals/deals.module';

@Module({
  imports: [DealsModule],
  providers: [DiscordService]
})
export class DiscordModule {}
