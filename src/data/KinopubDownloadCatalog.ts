/** Официальные и распространённые ссылки на установку Kinopub (kino.pub), см. app.md. */
export class KinopubDownloadLink {
  constructor(
    public readonly label: string,
    public readonly url: string
  ) {}
}

export class KinopubDownloadCatalog {
  public static readonly androidApk: readonly KinopubDownloadLink[] = [
    new KinopubDownloadLink(
      "APKPure — карточка Kinopub",
      "https://apkpure.com/kinopub/com.kinopub"
    ),
    new KinopubDownloadLink(
      "APKPure — загрузка APK",
      "https://apkpure.com/kinopub/com.kinopub/download"
    ),
    new KinopubDownloadLink("Зеркало APK (apkpure.net)", "https://apkpure.net/kinopub/com.kinopub"),
  ];

  public static readonly androidTvFan: readonly KinopubDownloadLink[] = [
    new KinopubDownloadLink("KINOPUB FAN — Appteka", "https://appteka.store/app/2ebr114306"),
  ];

  public static readonly web: readonly KinopubDownloadLink[] = [
    new KinopubDownloadLink("Веб-версия kino.pub", "https://kino.pub"),
  ];
}
