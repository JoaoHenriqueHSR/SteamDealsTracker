import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DealsModule } from './deals/deals.module';
import { DiscordModule } from './discord/discord.module';

@Module({
  imports: [DealsModule, DiscordModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
