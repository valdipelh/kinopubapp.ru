/** Категория сервиса в обзоре рынка (2026). */
export type MarketGroup =
  | "paid_official"
  | "low_cost"
  | "free_ad_supported";

export class StreamingServiceRow {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly url: string,
    public readonly kind: string,
    public readonly priceRubPerMonth: string,
    public readonly ads: string,
    public readonly seoHint: string,
    public readonly group: MarketGroup
  ) {}

  public get hostname(): string {
    try {
      return new URL(this.url).hostname.replace(/^www\./, "");
    } catch {
      return this.url;
    }
  }
}

export class BrandMark {
  constructor(
    public readonly slug: string,
    public readonly shortLabel: string,
    public readonly gradient: string
  ) {}
}

export class BrandMarkRegistry {
  private static readonly marks: Record<string, BrandMark> = {
    seriescast: new BrandMark("seriescast", "SC", "linear-gradient(135deg,#6366f1 0%,#a855f7 100%)"),
    kinopub: new BrandMark("kinopub", "KP", "linear-gradient(135deg,#f97316 0%,#eab308 100%)"),
    kinopoisk: new BrandMark("kinopoisk", "КП", "linear-gradient(135deg,#ff6b00 0%,#ff3300 100%)"),
    okko: new BrandMark("okko", "OK", "linear-gradient(135deg,#00c853 0%,#00e676 100%)"),
    ivi: new BrandMark("ivi", "IV", "linear-gradient(135deg,#e91e63 0%,#9c27b0 100%)"),
    start: new BrandMark("start", "ST", "linear-gradient(135deg,#2962ff 0%,#00b0ff 100%)"),
    wink: new BrandMark("wink", "WK", "linear-gradient(135deg,#7c4dff 0%,#536dfe 100%)"),
    premier: new BrandMark("premier", "PR", "linear-gradient(135deg,#d500f9 0%,#aa00ff 100%)"),
    amediateka: new BrandMark("amediateka", "AM", "linear-gradient(135deg,#37474f 0%,#263238 100%)"),
    netflix: new BrandMark("netflix", "N", "linear-gradient(135deg,#e50914 0%,#b20710 100%)"),
    appletv: new BrandMark("appletv", "AT", "linear-gradient(135deg,#555 0%,#111 100%)"),
    prime: new BrandMark("prime", "PV", "linear-gradient(135deg,#00a8e1 0%,#146eb4 100%)"),
    disney: new BrandMark("disney", "D+", "linear-gradient(135deg,#113ccf 0%,#0a1747 100%)"),
    soap4: new BrandMark("soap4", "S4", "linear-gradient(135deg,#00bcd4 0%,#0097a7 100%)"),
    lampa: new BrandMark("lampa", "LM", "linear-gradient(135deg,#607d8b 0%,#455a64 100%)"),
    lazymedia: new BrandMark("lazymedia", "LZ", "linear-gradient(135deg,#8bc34a 0%,#689f38 100%)"),
    zona: new BrandMark("zona", "ZN", "linear-gradient(135deg,#ff9800 0%,#f57c00 100%)"),
    filmix: new BrandMark("filmix", "FX", "linear-gradient(135deg,#3f51b5 0%,#303f9f 100%)"),
    filmix_free: new BrandMark("filmix_free", "FX", "linear-gradient(135deg,#5c6bc0 0%,#3949ab 100%)"),
    hdrezka: new BrandMark("hdrezka", "HR", "linear-gradient(135deg,#4caf50 0%,#2e7d32 100%)"),
    rezka: new BrandMark("rezka", "RZ", "linear-gradient(135deg,#8bc34a 0%,#558b2f 100%)"),
    lordfilm: new BrandMark("lordfilm", "LF", "linear-gradient(135deg,#9e9e9e 0%,#616161 100%)"),
    kinogo: new BrandMark("kinogo", "KG", "linear-gradient(135deg,#ff5722 0%,#d84315 100%)"),
    seasonvar: new BrandMark("seasonvar", "SV", "linear-gradient(135deg,#009688 0%,#00695c 100%)"),
    serialzona: new BrandMark("serialzona", "SZ", "linear-gradient(135deg,#795548 0%,#5d4037 100%)"),
    vseseriali: new BrandMark("vseseriali", "VS", "linear-gradient(135deg,#3e2723 0%,#5d4037 100%)"),
    zetflix: new BrandMark("zetflix", "ZF", "linear-gradient(135deg,#c62828 0%,#b71c1c 100%)"),
    kinokrad: new BrandMark("kinokrad", "KK", "linear-gradient(135deg,#546e7a 0%,#37474f 100%)"),
    baskino: new BrandMark("baskino", "BK", "linear-gradient(135deg,#6d4c41 0%,#4e342e 100%)"),
    gidonline: new BrandMark("gidonline", "GO", "linear-gradient(135deg,#1565c0 0%,#0d47a1 100%)"),
  };

  public static resolve(serviceId: string): BrandMark {
    const found = BrandMarkRegistry.marks[serviceId];
    if (found) return found;
    return new BrandMark(serviceId, "?", "linear-gradient(135deg,#64748b 0%,#475569 100%)");
  }
}

export class StreamingMarketCatalog {
  private static readonly rows: StreamingServiceRow[] = [
    new StreamingServiceRow(
      "kinopoisk",
      "Кинопоиск HD",
      "https://hd.kinopoisk.ru",
      "стриминг",
      "~499–699 ₽",
      "нет",
      "Смотреть фильмы и сериалы онлайн без рекламы. Новинки, HBO и эксклюзивы.",
      "paid_official"
    ),
    new StreamingServiceRow(
      "okko",
      "Okko",
      "https://okko.tv",
      "стриминг",
      "~499–799 ₽",
      "нет",
      "Онлайн-кинотеатр с фильмами в 4K и Dolby Vision.",
      "paid_official"
    ),
    new StreamingServiceRow(
      "ivi",
      "IVI",
      "https://ivi.ru",
      "стриминг",
      "~499–699 ₽",
      "частично",
      "Большая библиотека, в т.ч. бесплатный контент с рекламой.",
      "paid_official"
    ),
    new StreamingServiceRow(
      "start",
      "START",
      "https://start.ru",
      "стриминг",
      "~499–799 ₽",
      "нет",
      "Российские сериалы и эксклюзивные премьеры без рекламы.",
      "paid_official"
    ),
    new StreamingServiceRow(
      "wink",
      "Wink",
      "https://wink.ru",
      "стриминг + ТВ",
      "~499–799 ₽",
      "нет",
      "Онлайн ТВ и фильмы в одном сервисе.",
      "paid_official"
    ),
    new StreamingServiceRow(
      "premier",
      "Premier",
      "https://premier.one",
      "стриминг",
      "~499–599 ₽",
      "нет",
      "Сериалы ТНТ и эксклюзивный контент онлайн.",
      "paid_official"
    ),
    new StreamingServiceRow(
      "amediateka",
      "Амедиатека",
      "https://amediateka.ru",
      "стриминг",
      "~599–899 ₽",
      "нет",
      "Официальный доступ к HBO и мировым сериалам.",
      "paid_official"
    ),
    new StreamingServiceRow(
      "netflix",
      "Netflix",
      "https://netflix.com",
      "стриминг",
      "~700–1200 ₽",
      "нет",
      "Популярный мировой сервис для просмотра фильмов и сериалов.",
      "paid_official"
    ),
    new StreamingServiceRow(
      "appletv",
      "Apple TV+",
      "https://tv.apple.com",
      "стриминг",
      "~499 ₽",
      "нет",
      "Оригинальные фильмы и сериалы Apple.",
      "paid_official"
    ),
    new StreamingServiceRow(
      "prime",
      "Amazon Prime Video",
      "https://primevideo.com",
      "стриминг",
      "~700–1000 ₽",
      "нет",
      "Зарубежные фильмы и сериалы онлайн.",
      "paid_official"
    ),
    new StreamingServiceRow(
      "disney",
      "Disney+",
      "https://disneyplus.com",
      "стриминг",
      "~700–1000 ₽",
      "нет",
      "Marvel, Star Wars и Disney.",
      "paid_official"
    ),
    new StreamingServiceRow(
      "seriescast",
      "SeriesCast",
      "https://seriescast.ru",
      "стриминг",
      "~0–300 ₽",
      "нет",
      "Фильмы и сериалы онлайн без рекламы. Удобный интерфейс и новые релизы.",
      "low_cost"
    ),
    new StreamingServiceRow(
      "kinopub",
      "Кинопаб (Kinopub)",
      "https://kinopub.me",
      "стриминг",
      "~150–300 ₽",
      "нет",
      "Популярный сервис без рекламы с хорошим качеством.",
      "low_cost"
    ),
    new StreamingServiceRow(
      "soap4",
      "Soap4.me",
      "https://soap4.me",
      "стриминг",
      "~0 ₽",
      "нет",
      "Сериалы онлайн без рекламы, удобное отслеживание.",
      "low_cost"
    ),
    new StreamingServiceRow(
      "lampa",
      "Lampa",
      "https://lampa.mx",
      "агрегатор",
      "0 ₽",
      "нет",
      "Просмотр через разные источники.",
      "low_cost"
    ),
    new StreamingServiceRow(
      "lazymedia",
      "LazyMedia Deluxe",
      "https://lazycatsoftware.com",
      "агрегатор",
      "0 ₽",
      "нет",
      "Android-приложение для просмотра без рекламы.",
      "low_cost"
    ),
    new StreamingServiceRow(
      "zona",
      "Zona",
      "https://zona.ru",
      "торрент-стриминг",
      "0 ₽",
      "нет",
      "Просмотр через торрент онлайн без скачивания.",
      "low_cost"
    ),
    new StreamingServiceRow(
      "filmix",
      "Filmix (премиум)",
      "https://filmix.ac",
      "стриминг",
      "~200–300 ₽",
      "нет",
      "Премиум без рекламы.",
      "low_cost"
    ),
    new StreamingServiceRow(
      "hdrezka",
      "HDrezka",
      "https://hdrezka.ag",
      "стриминг",
      "0 ₽",
      "много",
      "Бесплатный просмотр в хорошем качестве.",
      "free_ad_supported"
    ),
    new StreamingServiceRow(
      "rezka",
      "Rezka (зеркала)",
      "https://rezka.ag",
      "стриминг",
      "0 ₽",
      "много",
      "Фильмы и сериалы через зеркала.",
      "free_ad_supported"
    ),
    new StreamingServiceRow(
      "lordfilm",
      "LordFilm",
      "https://lordfilm.lu",
      "стриминг",
      "0 ₽",
      "много",
      "Бесплатный просмотр без регистрации.",
      "free_ad_supported"
    ),
    new StreamingServiceRow(
      "kinogo",
      "Kinogo",
      "https://kinogo.biz",
      "стриминг",
      "0 ₽",
      "много",
      "Большая база фильмов.",
      "free_ad_supported"
    ),
    new StreamingServiceRow(
      "filmix_free",
      "Filmix (free)",
      "https://filmix.ac",
      "стриминг",
      "0 ₽",
      "много",
      "Бесплатный тариф с рекламой.",
      "free_ad_supported"
    ),
    new StreamingServiceRow(
      "seasonvar",
      "Seasonvar",
      "https://seasonvar.ru",
      "стриминг",
      "0 ₽",
      "умеренно",
      "Сериалы по сезонам бесплатно.",
      "free_ad_supported"
    ),
    new StreamingServiceRow(
      "serialzona",
      "SerialZona",
      "https://serialzona.ru",
      "агрегатор",
      "0 ₽",
      "много",
      "Подборки и ссылки на просмотр.",
      "free_ad_supported"
    ),
    new StreamingServiceRow(
      "vseseriali",
      "VseSeriali",
      "https://vseseriali.ru",
      "агрегатор",
      "0 ₽",
      "мало",
      "Где смотреть сериал онлайн.",
      "free_ad_supported"
    ),
    new StreamingServiceRow(
      "zetflix",
      "Zetflix",
      "https://zetflix.online",
      "стриминг",
      "0 ₽",
      "много",
      "Фильмы онлайн бесплатно.",
      "free_ad_supported"
    ),
    new StreamingServiceRow(
      "kinokrad",
      "Kinokrad",
      "https://kinokrad.co",
      "стриминг",
      "0 ₽",
      "много",
      "Большая база фильмов и сериалов.",
      "free_ad_supported"
    ),
    new StreamingServiceRow(
      "baskino",
      "Baskino",
      "https://baskino.me",
      "стриминг",
      "0 ₽",
      "много",
      "Фильмы бесплатно онлайн.",
      "free_ad_supported"
    ),
    new StreamingServiceRow(
      "gidonline",
      "Gidonline",
      "https://gidonline.io",
      "стриминг",
      "0 ₽",
      "много",
      "Классический сайт с фильмами онлайн.",
      "free_ad_supported"
    ),
  ];

  public static get all(): readonly StreamingServiceRow[] {
    return StreamingMarketCatalog.rows;
  }

  public static byGroup(group: MarketGroup): StreamingServiceRow[] {
    return StreamingMarketCatalog.rows.filter((r) => r.group === group);
  }

  public static get seriescast(): StreamingServiceRow | undefined {
    return StreamingMarketCatalog.rows.find((r) => r.id === "seriescast");
  }

  public static get kinopub(): StreamingServiceRow | undefined {
    return StreamingMarketCatalog.rows.find((r) => r.id === "kinopub");
  }
}
