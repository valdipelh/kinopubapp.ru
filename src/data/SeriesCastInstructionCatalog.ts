/** Шаги инструкции SeriesCast (см. seriescast/seriescast.md), пути относительно public/. */
export class SeriesCastInstructionStep {
  constructor(
    public readonly order: number,
    public readonly title: string,
    public readonly description: string,
    public readonly imageUrl: string,
    public readonly imageAlt: string
  ) {}
}

export class SeriesCastInstructionCatalog {
  public static readonly heroImageUrl = "/seriescast/seriescast.jpg";

  public static readonly steps: readonly SeriesCastInstructionStep[] = [
    new SeriesCastInstructionStep(
      1,
      "Регистрация",
      "Откройте seriescast.ru и создайте учётную запись: логин, e-mail, пароль. Подтвердите согласие с офертой и политикой конфиденциальности.",
      "/seriescast/pic1.png",
      "Форма регистрации SeriesCast: логин, e-mail, пароль, промокод"
    ),
    new SeriesCastInstructionStep(
      2,
      "Подтвердите e-mail",
      "Проверьте почту и перейдите по ссылке из письма. Если письма нет — загляните в «Спам» или запросите повторную отправку.",
      "/seriescast/pic2.png",
      "Экран «Почти готово»: проверьте почтовый ящик для подтверждения регистрации"
    ),
    new SeriesCastInstructionStep(
      3,
      "Подключите бота в Telegram",
      "В настройках профиля нажмите «Подключить бота» рядом с Telegram. После подключения доступен пробный период без ввода карты.",
      "/seriescast/pic3.png",
      "Настройки SeriesCast: пункт Telegram и ссылка «Подключить бота»"
    ),
  ];
}
