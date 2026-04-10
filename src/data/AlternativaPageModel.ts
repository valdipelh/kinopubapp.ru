import type { MarketGroup } from "./StreamingMarket";
import { StreamingMarketCatalog } from "./StreamingMarket";

/** SEO и группы для страниц /alternativa/:slug. */
export class AlternativaPageModel {
  public static groupTitle(group: MarketGroup): string {
    const map: Record<MarketGroup, string> = {
      paid_official: "Платно и официально",
      low_cost: "Доступно по цене / без рекламы в подписке",
      free_ad_supported: "Бесплатно / с рекламой",
    };
    return map[group];
  }

  public static pageTitle(name: string): string {
    return `${name} — альтернатива Kinopub, цена и ссылка | kinopubapp.ru`;
  }

  public static pageDescription(row: {
    name: string;
    seoHint: string;
    priceRubPerMonth: string;
    ads: string;
  }): string {
    return `${row.name}: ${row.seoHint} Ориентир по цене ${row.priceRubPerMonth}, реклама: ${row.ads}. Ссылка на сайт и сравнение с Kinopub.`;
  }

  public static bySlug(slug: string) {
    return StreamingMarketCatalog.all.find((r) => r.id === slug);
  }
}
