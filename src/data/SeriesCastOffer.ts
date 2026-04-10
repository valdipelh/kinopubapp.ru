/** Описание пробного периода SeriesCast (актуально для SEO-блока на kinopubapp.ru). */
export class SeriesCastOffer {
  public static readonly siteUrl = "https://seriescast.ru";
  public static readonly trialDays = 3;
  public static readonly trialRequiresCard = false;
  public static readonly activationViaTelegramBot = true;

  public static readonly steps: readonly string[] = [
    "Зарегистрируйтесь на seriescast.ru и подтвердите e-mail.",
    "Подключите Telegram-бота сервиса — активируется бесплатный пробный период.",
    `Пользуйтесь каталогом ${SeriesCastOffer.trialDays} дня без оплаты: без привязки банковской карты и скрытых списаний.`,
  ];

  public static summaryLine(): string {
    return `До ${SeriesCastOffer.trialDays} дней бесплатно при подключении бота — без ввода карты.`;
  }
}
