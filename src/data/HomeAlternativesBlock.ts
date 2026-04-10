import { StreamingMarketCatalog } from "./StreamingMarket";
import { SeriesCastOffer } from "./SeriesCastOffer";

/** Три альтернативы для главной: SeriesCast, Lampa, Кинопоиск HD. */
export class HomeAlternativesBlock {
  public static readonly serviceIds = ["seriescast", "lampa", "kinopoisk"] as const;

  public static rows() {
    return HomeAlternativesBlock.serviceIds.map((id) => {
      const row = StreamingMarketCatalog.all.find((r) => r.id === id);
      if (!row) throw new Error(`Сервис не найден: ${id}`);
      return row;
    });
  }

  public static extraNoteFor(id: string): string | null {
    if (id === "seriescast") return SeriesCastOffer.summaryLine();
    return null;
  }
}
