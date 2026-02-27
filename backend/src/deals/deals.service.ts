import { Injectable } from '@nestjs/common';
import { HttpService } from "@nestjs/axios";
import { firstValueFrom } from "rxjs";
import { SteamDeal } from './deals.interface';
import * as cheerio from 'cheerio';

@Injectable()
export class DealsService {

  constructor(private readonly httpService: HttpService) { }

  async getBrazilianPrice(): Promise<SteamDeal[]> {

    const games: SteamDeal[] = [];
    const count = 50;
    const maxPages = 5;

    const requests: Promise<any>[] = [];

    for (let page = 0; page < maxPages; page++) {
      
      const start = page * count;

      const url = `https://store.steampowered.com/search/results/?specials=1&cc=BR&infinite=1&count=${count}&start=${start}&sort_by=Price_ASC`;

      requests.push(
        firstValueFrom(this.httpService.get(url))
      );
    }

    const responses = await Promise.all(requests);

    for (const response of responses) {

      const html = response.data.results_html;

      if (!html) continue;

      const $ = cheerio.load(html);
      const rows = $('.search_result_row');

      rows.each((_, element) => {

        const discountText = $(element).find('.discount_pct').text().trim();

        if (discountText === "-100%") {

          const title = $(element).find('.title').text().trim();
          const url = $(element).attr('href') || "";

          const originalPriceText = $(element).find('.discount_original_price').text().trim().replace("R$", "").replace(",", ".");

          const originalPrice = Number(originalPriceText);

          games.push({
            title,
            url,
            originalPrice,
            discount: 100,
          });
        }
      });
    }
    return games;
  }
}
