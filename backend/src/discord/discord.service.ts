import { Injectable, OnModuleInit } from '@nestjs/common';
import { Client, GatewayIntentBits, TextChannel } from 'discord.js';
import { DealsService } from '../deals/deals.service';
import "dotenv/config";

@Injectable()
export class DiscordService implements OnModuleInit {

  private client: Client;

  constructor(private readonly dealsService: DealsService) {
    this.client = new Client({
      intents: [GatewayIntentBits.Guilds]
    });
  }

  async onModuleInit() {
    await this.client.login(process.env.DISCORD_TOKEN);

    this.client.once('clientReady', async () => {
      console.log(`Bot online: ${this.client.user?.tag}`);

      await this.sendFreeGames();
    });
  }

  async sendFreeGames() {
   try {
    const deals = await this.dealsService.getBrazilianPrice();

    if (!deals || deals.length === 0) {
      console.log("Nenhum jogo grátis encontrado.");
      return;
    }

    const channel = await this.client.channels.fetch(
      process.env.DISCORD_CHANNEL_ID!,
    );

    if (!channel || !channel.isTextBased()) return;

    const message = deals
      .map(g => `🎮 **${g.title}**\n${g.url}`)
      .join('\n\n');

    if (!message.trim()) return;

    await (channel as TextChannel).send(message);

  } catch (error) {
    console.error("Erro ao enviar jogos:", error);
  }
  }
}