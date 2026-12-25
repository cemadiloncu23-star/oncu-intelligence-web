/**
 * Ana sayfanın Türkçe ve İngilizce metinleri. Sayılar ölçümdür; kaynakları:
 *  - geçiş (serit): Sentinel-2B, 2 Eylül 2026, bağıl yörünge 64; süre ürün kimliğindeki başlangıç zamanından ve yörünge hızından
 *  - iller: 1 Aralık 2025 – 30 Kasım 2026, il merkezi çevresinde 5 km, sınıf haritası (SCL)
 *  - örnek saha: KutGöz nöbetinin kendi çıktısı (lib/uydu/yil.json)
 *  - eşikler ve gecikme: backend docs/uydu-nobeti.md
 *  - örnek rapor ve panel görüntüsü: aynı örnek sahanın arşivinden, 25 Aralık 2026 (public/ornek, public/panel)
 *  - fizibilite karnesinin ağırlıkları ve bölümleri: backend src/ges_fizibilite.py, src/analiz_raporu.py
 */
export type Dil = "tr" | "en";

export const EPOSTA = "iletisim@oncuintelligence.com";

type Ikili = [string, string];

export type Bulgu = {
  id: string;
  ad: string;
  metin: string;
  bilgi: Ikili[];
  yer: string;
  kareler: { dosya: string; tarih: string; not: string; cizim?: "su" | "bicim" }[];
};

const tr = {
  baslik: "ÖNC Intelligence | KutGöz ile enerji sahalarının uydudan izlenmesi",
  tanim:
    "KutGöz güneş santrallerini ve enerji sahalarını Sentinel-2 ve radar uydularıyla izler: ot, biçim, su birikmesi, kar, yapım ilerlemesi ve yakındaki yangın, yeriyle ve alanıyla.",
  atla: "İçeriğe geç",
  gez: {
    ad: "Ana gezinme",
    menu: "Menü",
    kapat: "Kapat",
    dil: "English",
    dilYol: "/en",
    panel: "Panele giriş",
    ogeler: [
      ["Örnek saha", "/#ornek-saha"],
      ["Neleri bulur", "/#neleri-bulur"],
      ["Sınırları", "/#sinirlar"],
      ["Örnek rapor", "/ornek-rapor"],
      ["Paketler", "/paketler"],
      ["İletişim", "/iletisim"],
    ] as Ikili[],
  },
  ust: {
    h1: "Uydu sahanızın üstünden geçer. KutGöz neyin değiştiğini söyler.",
    p: "Güneş santralleri ve enerji sahaları için uydu izleme yazılımı. Gelen her görüntüyü sahanızın geçmişiyle karşılaştırır; otu, su birikmesini, karı, yapım ilerlemesini ve yakındaki yangını yeriyle ve alanıyla gösterir.",
    istek: "Ücretsiz ön değerlendirme isteyin",
    ornek: "Örnek sahaya bakın",
  },
  serit: {
    resim: "Sentinel-2B uydusunun 2 Eylül 2026 geçişi: Karadeniz'den Akdeniz'e Türkiye'nin gerçek renkli uydu görüntüsü",
    karadeniz: "Karadeniz",
    akdeniz: "Akdeniz",
    kuzey: "K",
    dogu: "D",
    tek: {
      h: "Bu ekran tek bir uydu geçişi",
      p: "Sentinel-2B, 2 Eylül 2026 günü Karadeniz'den Akdeniz'e iki dakikada geçti ve 288 kilometre genişliğindeki bu şeridi çekti. Aşağı indikçe uçuş yönünde ilerlersiniz.",
      k: "Kenardaki saat ve enlem, o çizgideki satırın çekildiği an ve yerdir.",
    },
    il: {
      h: "Uydu sahanızı ne sıklıkta görür?",
      sec: "İl",
      sonuc: (il: string, g: number, a: number) => `${il}: 365 günün ${g} gününde görüntü geldi. Bunların ${a} tanesinde hava açıktı.`,
      ara: (n: number) => `İki açık görüntü arasındaki en uzun bekleme ${n} gün.`,
      acik: "Açık",
      bulutlu: "Bulutlu",
      k: "1 Aralık 2025 – 30 Kasım 2026, il merkezinin çevresindeki 5 kilometrelik alan. Açık: alanın en az %95'i bulutsuz.",
      ay: ["Ara", "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas"],
      grafik: "Yılın günleri: uzun çizgi açık görüntü, kısa çizgi bulutlu görüntü",
    },
    piksel: {
      h: "Her piksel yerde 10 metre",
      p: "Manavgat Çayı'nın denize döküldüğü yer, aynı geçişten tam ayrıntıyla. Yollar, seralar ve tarla sınırları seçilir; tek bir panel ya da çatlak modül seçilmez. KutGöz bulgularını bu ölçeğe göre verir.",
      alt: "Manavgat Çayı'nın denize döküldüğü kıyı, Sentinel-2, 10 metre ayrıntı",
    },
    son: {
      h: "Şimdi tek bir sahaya inelim",
      p: "Aynı uydular ve aynı yazılım, bu kez bir güneş santralinin son on üç ayı için.",
    },
  },
  yil: {
    giris:
      "Kaliforniya'da otlak üzerine kurulu 645 hektarlık bir santral. KutGöz 19 Kasım 2025'ten bu yana gelen 191 görüntünün hepsine baktı, 96'sı bulutsuzdu. Tarihler, ölçümler ve bulgu metinleri sistemin kendi çıktısıdır. Santral müşterimiz değil; örnek olarak izlendi.",
    resim: (t: string) => `Santralin ${t} tarihli Sentinel-2 görüntüsü`,
    ot: "Otlu alan",
    otNot: "sahanın",
    ndvi: "Bitki düzeyi (NDVI)",
    uydu: "Uydu",
    saat: "Çekim saati (UTC)",
    onceki: "Önceki",
    sonraki: "Sonraki",
    kaydir: "Görüntü tarihi",
    olcek: "1 km",
    acik: "Bulutsuz geçiş",
    kapali: "Bulutlu geçiş",
    egri: "Otlu alanın sahaya oranı",
    donem: "Bulgu dönemi",
    yokBas: "Bu tarihte bulgu yok",
    yok: "Bitki, sahanın kendi kuru dönem düzeyinde.",
    bicim: ["Biçim izi", "8–20 Nisan 2026 arasında 239,7 hektar alanda (sahanın %37'si) bitki birden azaldı; çevrede aynı azalma yok. Biçim, ilaçlama ya da otlatma olabilir."] as Ikili,
    eski: ["Ot dönemi", "19 Kasım 2025 – 28 Nisan 2026 arasında sürdü. En geniş hâli 645,3 hektar, 8 Ocak 2026."] as Ikili,
    yeni: ["Yoğun ot", "Sahanın tamamına yakınında bitki, sahanın kuru dönem düzeyinin belirgin üstünde. İlk kez 1 Kasım 2026 görüntüsünde görüldü, 4 Kasım 2026'da ikinci bir geçişte doğrulandı."] as Ikili,
    aylar: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
  },
  bulgu: {
    h: "KutGöz neleri bulur",
    p: "Görüntüler gerçek Sentinel-2 geçişleridir. Yurt dışındaki santrallerden seçildi, hiçbiri müşterimiz değildir.",
    enk: "En küçük alan",
    kay: "Kaynak",
    ornek: "Görüntü",
    liste: [
      {
        id: "ot",
        ad: "Panel aralarında ot",
        metin: "Her noktanın bitki düzeyi, aynı noktanın kuru dönemiyle karşılaştırılır. Fark belirginleşince otlu alan hektar olarak yazılır, en yoğun bloklar sıralanır.",
        bilgi: [["En küçük alan", "Saha büyüklüğüne göre 0,3–3 hektar"], ["Kaynak", "Sentinel-2"]],
        yer: "Kaliforniya",
        kareler: [
          { dosya: "ot-1", tarih: "17 Ekim 2026", not: "Kuru dönem" },
          { dosya: "ot-2", tarih: "14 Aralık 2026", not: "Yağmurdan sonra, 640 hektar" },
        ],
      },
      {
        id: "bicim",
        ad: "Biçim izi",
        metin: "Ot iki geçiş arasında birden azalır, çevrede aynı azalma olmazsa biçim izi olarak işaretlenir. Yapılan işin uydudan teyidine yarar.",
        bilgi: [["En küçük alan", "Sahanın %10'u, en az 0,3 hektar"], ["Kaynak", "Sentinel-2"]],
        yer: "Kaliforniya",
        kareler: [
          { dosya: "bicim-1", tarih: "8 Nisan 2026", not: "Bloklar hâlâ otlu" },
          { dosya: "bicim-2", tarih: "20 Nisan 2026", not: "Çizili alan 239,7 hektar", cizim: "bicim" },
        ],
      },
      {
        id: "su",
        ad: "Su birikmesi",
        metin: "Açık havada suyun rengine, bulutlu günlerde radar yansımasına bakar. Bulgu ikinci bir geçişte de görülmeden bildirilmez.",
        bilgi: [["En küçük alan", "Yaklaşık 0,25–0,5 hektar"], ["Kaynak", "Sentinel-2, Sentinel-1 radar"]],
        yer: "Birleşik Arap Emirlikleri",
        kareler: [
          { dosya: "su-1", tarih: "22 Nisan 2024", not: "Fırtınadan altı gün sonra, çizili iki birikinti 2,4 hektar", cizim: "su" },
          { dosya: "su-2", tarih: "12 Mayıs 2024", not: "Su çekilmiş" },
        ],
      },
      {
        id: "kar",
        ad: "Panel üstünde kar",
        metin: "Panellerin parlaklığını çevredeki karla karşılaştırır: panel hâlâ kar altında mı, açılmış mı?",
        bilgi: [["En küçük alan", "Panel alanının %30'u"], ["Kaynak", "Sentinel-2"]],
        yer: "Minnesota",
        kareler: [
          { dosya: "kar-1", tarih: "2 Ocak 2026", not: "Paneller kar altında" },
          { dosya: "kar-2", tarih: "12 Ocak 2026", not: "Çevre karlı, paneller açılmış" },
        ],
      },
      {
        id: "yapim",
        ad: "Yapım ilerlemesi",
        metin: "Panel kaplı alanı ayda bir ölçer ve proje planıyla karşılaştırır. Yalnız panel yüzeyi görülür; kazık, kablo ve trafo işi görülmez.",
        bilgi: [["Ölçüm sıklığı", "Ayda bir"], ["Kaynak", "Sentinel-2"]],
        yer: "Mısır",
        kareler: [
          { dosya: "yapim-1", tarih: "25 Şubat 2018", not: "Tek parsel" },
          { dosya: "yapim-2", tarih: "17 Aralık 2018", not: "Kazı ve ilk paneller" },
          { dosya: "yapim-3", tarih: "26 Ocak 2020", not: "Parseller dolmuş" },
        ],
      },
      {
        id: "yangin",
        ad: "Yakındaki yangın",
        metin: "NASA'nın sıcak nokta verisi üç saatte bir denetlenir; e-posta bildirimi açıksa 5 kilometre içindeki sıcak nokta hemen gönderilir. Yanan alan sonraki açık görüntüde görülür.",
        bilgi: [["Ayrıntı", "375 metrelik sıcak nokta"], ["Kaynak", "NASA FIRMS"]],
        yer: "Kaliforniya",
        kareler: [
          { dosya: "yangin-1", tarih: "12 Mayıs 2019", not: "Yangından önce" },
          { dosya: "yangin-2", tarih: "6 Haziran 2019", not: "Yanan alan yaklaşık 400 hektar" },
        ],
      },
    ] as Bulgu[],
  },
  panel: {
    h: "Aynı bilgi, panelinizde",
    p: "Görüntü, bulgu, tarih ve alan tek ekranda durur. Yeni görüntü geldiğinde sizin bir düğmeye basmanız gerekmez.",
    alt: "KutGöz paneli: örnek santralin 19 Aralık 2026 uydu görüntüsü, açık ve geçmiş bulguları, on üç aylık geçiş şeridi",
    not: "Panelin gerçek ekranı, yukarıdaki örnek sahayla.",
    ozellik: [
      ["Göreve dönüşür", "Bulgudan sahadaki kişiye görev açılır; fotoğraf ve sonuç aynı kaydın altında toplanır."],
      ["Üretim verisiyle okunur", "Yüklenen üretim verisinden string, invertör ve tracker arıza adayları çıkarılır."],
      ["Rapor olarak çıkar", "Saha raporu ve günlük durum tek tıkla PDF olarak iner; toplantıya olduğu gibi götürülür."],
    ] as Ikili[],
    bag: "Örnek raporu açın",
  },
  arazi: {
    h: "Arazi almadan önce",
    p: "Yatırım düşündüğünüz arazi için ön fizibilite karnesi hazırlanır. Dört ölçüm puanlanır, veri yoksa boş bırakılır; tahmin yazılmaz.",
    bag: "Karnenin bölümlerini görün",
    bas: ["Ölçüm", "Neye bakılır", "Ağırlık"] as [string, string, string],
    satir: [
      ["Güneş kaynağı", "Son 365 günün ışınımı ve sıcaklığı, panel düzlemine aktarılmış yıllık verim", "%45"],
      ["Eğim ve bakı", "Yükseklik modelinden arazi eğimi ve yönü", "%20"],
      ["Arazi örtüsü", "Uydudan bitki, su ve yapılaşma izi", "%20"],
      ["Saha büyüklüğü", "Çizilen sınırın alanı ve sığacak kurulu güç", "%15"],
    ] as [string, string, string][],
  },
  sinir: {
    h: "Uydunun göremedikleri",
    p: "Karar verirken neye güvenebileceğinizi bilmeniz gerekir. KutGöz şunları görmez ya da kesin söylemez.",
    alt: "Aynı santralin üstünü kaplayan bulutlar, 29 Aralık 2025 Sentinel-2 görüntüsü",
    not: "29 Aralık 2025, aynı santral. Çizilen sınırın içi bulutun altında kaldığı için bu görüntü ölçüme alınmadı.",
    liste: [
      ["Tek panelin arızası", "Sıcak hücre, çatlak modül ve string arızası uydudan seçilmez. Bunun için panelde drone termal görüntüsü ve üretim verisi araçları ayrıca bulunur."],
      ["Panel altındaki ot ve su", "Yalnız panel aralarında ve çevresinde açıkta kalan yüzey ölçülür."],
      ["Panel kirliliği", "Toz uydudan ölçülmez; yağış, havadaki toz ve varsa üretim verisinden hesaplanır."],
      ["Bulutlu gün", "Optik uydu bulutun altını görmez. Türkiye'de bir il merkezinden yılda ortanca 102 gün görüntü gelir, 47'sinde hava açıktır."],
      ["O an olan biten", "Görüntü geçişten ortanca 41 saat sonra yayımlanır, bulgu ikinci geçişte doğrulanır. Açık havada haber dört ila yedi günde ulaşır."],
      ["Kesin hüküm", "Her bulgu adaydır. Son söz sahaya bakan kişinindir; verdiği karar aynı kayda işlenir."],
    ] as Ikili[],
  },
  veri: {
    h: "Veri nereden geliyor",
    p: "Hepsi açık kamu verisidir. Ayrıntı, kaynağın verdiği kadardır; KutGöz bunun ötesini görüyormuş gibi göstermez.",
    bas: ["Kaynak", "Ne için kullanılır", "Ayrıntı"] as [string, string, string],
    satir: [
      ["Sentinel-2", "Ot, biçim, su, kar, yapım ilerlemesi", "10 m"],
      ["Sentinel-1 radar", "Bulutlu günde su birikmesi", "10 m"],
      ["NASA FIRMS (VIIRS)", "Yakındaki yangın", "375 m"],
      ["Landsat 8 ve 9", "Yüzey sıcaklığı", "100 m"],
      ["Copernicus DEM", "Eğim ve yükseklik", "30 m"],
      ["ERA5 ve CAMS", "Işınım, sıcaklık, yağış, havadaki toz", "9–40 km"],
    ] as [string, string, string][],
  },
  basla: {
    h: "Kendi sahanızla deneyin",
    p: "Ön değerlendirme ücretsizdir; sahanın konumu yeterlidir.",
    adim: [
      ["Konumu gönderin", "Koordinat ya da harita bağlantısını yazın. KML dosyanız varsa e-postayla ekleyebilirsiniz."],
      ["Geçmişe bakalım", "Sahanızın üstünden geçen görüntüler indirilir ve ölçülür."],
      ["Sonucu konuşalım", "Bulguları tarihleri ve alanlarıyla birlikte panel üzerinde gösteririz."],
    ] as Ikili[],
  },
  form: {
    ad: "Ad soyad",
    eposta: "E-posta",
    sirket: "Şirket",
    telefon: "Telefon",
    istege: "(isteğe bağlı)",
    konum: "Sahanın konumu",
    konumNot: "Koordinat, harita bağlantısı ya da il ve ilçe.",
    mesaj: "Ne öğrenmek istiyorsunuz?",
    gonder: "Gönder",
    gonderiliyor: "Gönderiliyor",
    tamam: "Mesajınız ulaştı. Verdiğiniz e-posta adresine yanıt yazacağız.",
    hata: "Mesaj gönderilemedi. Yazdıklarınız duruyor; yeniden deneyebilir ya da iletisim@oncuintelligence.com adresine yazabilirsiniz.",
    adHata: "Adınızı yazın.",
    epostaHata: "Geçerli bir e-posta adresi yazın.",
    mesajHata: "En az on karakterlik bir mesaj yazın.",
    dogrula: "Lütfen güvenlik doğrulamasını tamamlayın.",
  },
  alt: {
    kim: "ÖNC Intelligence, enerji sahalarını uydu verisiyle izleyen KutGöz yazılımını geliştirir.",
    kollar: [
      ["KutGöz", [["Örnek saha", "/#ornek-saha"], ["Neleri bulur", "/#neleri-bulur"], ["Sınırları", "/#sinirlar"], ["Örnek rapor", "/ornek-rapor"], ["Paketler", "/paketler"]]],
      ["Şirket", [["İletişim", "/iletisim"], ["Veri ve güvenlik", "/guven"], ["English", "/en"]]],
      ["Yasal", [["KVKK", "/kvkk"], ["Gizlilik", "/gizlilik"], ["Kullanım şartları", "/kullanim-sartlari"]]],
    ] as [string, Ikili[]][],
    pazar: "Hazır paketler",
    veri: "Görüntüler: değiştirilmiş Copernicus Sentinel verisi (2018–2026), ÖNC Intelligence tarafından işlendi. Geçiş saati, ürün kaydındaki başlangıç zamanından ve yörünge hızından hesaplandı.",
  },
};

export type Metin = typeof tr;

const en: Metin = {
  baslik: "ÖNC Intelligence | KutGöz satellite monitoring for energy sites",
  tanim:
    "KutGöz monitors solar plants and energy sites with Sentinel-2 and radar satellites: vegetation, mowing, standing water, snow, construction progress and nearby fires, each with its location and area.",
  atla: "Skip to content",
  gez: {
    ad: "Main navigation",
    menu: "Menu",
    kapat: "Close",
    dil: "Türkçe",
    dilYol: "/",
    panel: "Sign in",
    ogeler: [
      ["Example site", "/en#ornek-saha"],
      ["What it finds", "/en#neleri-bulur"],
      ["Limitations", "/en#sinirlar"],
      ["Data sources", "/en#veri"],
      ["Contact", "/en#iletisim"],
    ],
  },
  ust: {
    h1: "A satellite passes over your site. KutGöz tells you what changed.",
    p: "Satellite monitoring software for solar plants and energy sites. It compares every new image with your site's own history and shows vegetation, standing water, snow, construction progress and nearby fires with their location and area.",
    istek: "Request a free first assessment",
    ornek: "See an example site",
  },
  serit: {
    resim: "Sentinel-2B pass of 2 September 2026: true-colour satellite image of Türkiye from the Black Sea to the Mediterranean",
    karadeniz: "Black Sea",
    akdeniz: "Mediterranean Sea",
    kuzey: "N",
    dogu: "E",
    tek: {
      h: "This screen is a single satellite pass",
      p: "On 2 September 2026 Sentinel-2B crossed from the Black Sea to the Mediterranean in two minutes and recorded this strip, 288 kilometres wide. As you scroll down you move in the direction of flight.",
      k: "The local time and latitude at the edge are when and where that line was recorded.",
    },
    il: {
      h: "How often does the satellite see your site?",
      sec: "Province",
      sonuc: (il, g, a) => `${il}: images arrived on ${g} of 365 days. The sky was clear on ${a} of them.`,
      ara: (n) => `The longest wait between two clear images was ${n} days.`,
      acik: "Clear",
      bulutlu: "Cloudy",
      k: "1 December 2025 – 30 November 2026, a 5-kilometre area around each provincial centre. Clear means at least 95% of the area was free of cloud.",
      ay: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
      grafik: "Days of the year: long line for a clear image, short line for a cloudy one",
    },
    piksel: {
      h: "Each pixel is 10 metres on the ground",
      p: "The mouth of the Manavgat River from the same pass, in full detail. You can make out roads, greenhouses and field boundaries, but not a single panel or a cracked module. KutGöz reports its findings at this scale.",
      alt: "Coast at the mouth of the Manavgat River, Sentinel-2, 10-metre detail",
    },
    son: {
      h: "Now let's go down to one site",
      p: "The same satellites and the same software, this time for the last thirteen months of one solar plant.",
    },
  },
  yil: {
    giris:
      "A 645-hectare solar plant on grassland in California. KutGöz has looked at all 191 images received since 19 November 2025; 96 of them were cloud-free. The dates, measurements and findings are the system's own output, translated from Turkish. The plant is not our customer; we monitored it as an example.",
    resim: (t) => `Sentinel-2 image of the plant on ${t}`,
    ot: "Vegetated area",
    otNot: "of the site",
    ndvi: "Vegetation level (NDVI)",
    uydu: "Satellite",
    saat: "Time of image (UTC)",
    onceki: "Previous",
    sonraki: "Next",
    kaydir: "Image date",
    olcek: "1 km",
    acik: "Clear pass",
    kapali: "Cloudy pass",
    egri: "Share of the site with vegetation",
    donem: "Finding period",
    yokBas: "No finding on this date",
    yok: "Vegetation is at the site's own dry-season level.",
    bicim: ["Mowing trace", "Between 8 and 20 April 2026 vegetation dropped suddenly on 239.7 hectares (37% of the site), with no such drop in the surroundings. This can be mowing, spraying or grazing."],
    eski: ["Vegetation period", "Lasted from 19 November 2025 to 28 April 2026. At its widest it covered 645.3 hectares, on 8 January 2026."],
    yeni: ["Dense vegetation", "Across nearly the whole site, vegetation is clearly above the site's dry-season level. First seen on 1 November 2026, confirmed by a second pass on 4 November 2026."],
    aylar: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
  bulgu: {
    h: "What KutGöz finds",
    p: "The images are real Sentinel-2 passes over plants in several countries. None of them is our customer.",
    enk: "Smallest area",
    kay: "Source",
    ornek: "Image",
    liste: [
      {
        id: "ot",
        ad: "Vegetation between panels",
        metin: "The vegetation level of every point is compared with the same point in its dry season. Once the difference is clear, the vegetated area is given in hectares and the densest blocks are listed.",
        bilgi: [["Smallest area", "0.3–3 hectares, depending on site size"], ["Source", "Sentinel-2"]],
        yer: "California",
        kareler: [
          { dosya: "ot-1", tarih: "17 October 2026", not: "Dry season" },
          { dosya: "ot-2", tarih: "14 December 2026", not: "After the rain, 640 hectares" },
        ],
      },
      {
        id: "bicim",
        ad: "Mowing trace",
        metin: "If vegetation drops suddenly between two passes and the surroundings do not change in the same way, it is marked as a mowing trace. This lets you verify work from orbit.",
        bilgi: [["Smallest area", "10% of the site, at least 0.3 hectares"], ["Source", "Sentinel-2"]],
        yer: "California",
        kareler: [
          { dosya: "bicim-1", tarih: "8 April 2026", not: "Blocks still overgrown" },
          { dosya: "bicim-2", tarih: "20 April 2026", not: "Outlined area 239.7 hectares", cizim: "bicim" },
        ],
      },
      {
        id: "su",
        ad: "Standing water",
        metin: "It looks at the colour of water in clear weather and at radar reflections on cloudy days. A finding is not reported until a second pass shows it too.",
        bilgi: [["Smallest area", "About 0.25–0.5 hectares"], ["Source", "Sentinel-2, Sentinel-1 radar"]],
        yer: "United Arab Emirates",
        kareler: [
          { dosya: "su-1", tarih: "22 April 2024", not: "Six days after the storm, two outlined ponds, 2.4 hectares", cizim: "su" },
          { dosya: "su-2", tarih: "12 May 2024", not: "Water gone" },
        ],
      },
      {
        id: "kar",
        ad: "Snow on panels",
        metin: "It compares the brightness of the panels with the snow around them: are the panels still covered, or have they cleared?",
        bilgi: [["Smallest area", "30% of the panel area"], ["Source", "Sentinel-2"]],
        yer: "Minnesota",
        kareler: [
          { dosya: "kar-1", tarih: "2 January 2026", not: "Panels under snow" },
          { dosya: "kar-2", tarih: "12 January 2026", not: "Snow around, panels clear" },
        ],
      },
      {
        id: "yapim",
        ad: "Construction progress",
        metin: "It measures the area covered by panels once a month and compares it with the project plan. Only the panel surface is visible, not piling, cabling or transformer work.",
        bilgi: [["Frequency", "Monthly"], ["Source", "Sentinel-2"]],
        yer: "Egypt",
        kareler: [
          { dosya: "yapim-1", tarih: "25 February 2018", not: "One plot" },
          { dosya: "yapim-2", tarih: "17 December 2018", not: "Earthworks and first panels" },
          { dosya: "yapim-3", tarih: "26 January 2020", not: "Plots filled" },
        ],
      },
      {
        id: "yangin",
        ad: "Nearby fire",
        metin: "NASA hotspot data is checked every three hours, and with e-mail alerts on, a hotspot within 5 kilometres is sent at once. The burned area shows in the next clear image.",
        bilgi: [["Detail", "375-metre hotspot"], ["Source", "NASA FIRMS"]],
        yer: "California",
        kareler: [
          { dosya: "yangin-1", tarih: "12 May 2019", not: "Before the fire" },
          { dosya: "yangin-2", tarih: "6 June 2019", not: "Burned area about 400 hectares" },
        ],
      },
    ],
  },
  panel: {
    h: "The same information, in your panel",
    p: "Image, finding, date and area sit on one screen. When a new image arrives you don't have to press anything.",
    alt: "The KutGöz panel: satellite image of the example plant from 19 December 2026, open and past findings, and thirteen months of passes",
    not: "The actual panel with the example site above. The interface is in Turkish.",
    ozellik: [
      ["Becomes a task", "Open a task from a finding for the person on site; photos and the result stay under the same record."],
      ["Reads production data", "Candidate string, inverter and tracker faults are drawn from the production data you upload."],
      ["Comes out as a report", "The site report and the daily status download as PDF in one click, ready to take to a meeting."],
    ],
    bag: "Open the sample report (Turkish)",
  },
  arazi: {
    h: "Before you buy land",
    p: "For land you are considering, KutGöz prepares a preliminary feasibility card. Four measurements are scored; where data is missing the field stays empty instead of being guessed.",
    bag: "See the sections of the card (Turkish)",
    bas: ["Measurement", "What is checked", "Weight"],
    satir: [
      ["Solar resource", "Irradiation and temperature of the last 365 days, as annual yield on the panel plane", "45%"],
      ["Slope and aspect", "Gradient and direction from the elevation model", "20%"],
      ["Land cover", "Signs of vegetation, water and buildings from satellite", "20%"],
      ["Site size", "Area of the drawn boundary and the capacity that fits", "15%"],
    ],
  },
  sinir: {
    h: "What the satellite cannot see",
    p: "You need to know what you can rely on. KutGöz does not see these things, or does not state them as certain.",
    alt: "Cloud covering the same plant in the Sentinel-2 image of 29 December 2025",
    not: "29 December 2025, the same plant. The area inside the boundary was under cloud, so this image was not measured.",
    liste: [
      ["A fault in one panel", "Hot cells, cracked modules and string faults cannot be made out from orbit. The panel has separate tools for drone thermal images and production data."],
      ["Vegetation and water under panels", "Only the surface left open between and around the panels is measured."],
      ["Panel soiling", "Dust is not measured from orbit; it is calculated from rainfall, airborne dust and production data where available."],
      ["Cloudy days", "An optical satellite cannot see under cloud. A provincial centre in Türkiye gets images on a median of 102 days a year, 47 of them clear."],
      ["What is happening right now", "Images are published a median of 41 hours after the pass, and a finding is confirmed by a second pass. In clear weather the news takes four to seven days."],
      ["A final verdict", "Every finding is a candidate. The last word belongs to the person on site, and their decision is kept in the same record."],
    ],
  },
  veri: {
    h: "Where the data comes from",
    p: "All of it is open public data. The detail is what the source provides, and KutGöz does not pretend to see beyond it.",
    bas: ["Source", "Used for", "Detail"],
    satir: [
      ["Sentinel-2", "Vegetation, mowing, water, snow, construction progress", "10 m"],
      ["Sentinel-1 radar", "Standing water on cloudy days", "10 m"],
      ["NASA FIRMS (VIIRS)", "Nearby fires", "375 m"],
      ["Landsat 8 and 9", "Surface temperature", "100 m"],
      ["Copernicus DEM", "Slope and elevation", "30 m"],
      ["ERA5 and CAMS", "Irradiation, temperature, rainfall, airborne dust", "9–40 km"],
    ],
  },
  basla: {
    h: "Try it with your own site",
    p: "The first assessment is free; the location of the site is enough.",
    adim: [
      ["Send the location", "Write the coordinates or paste a map link. If you have a KML file you can attach it to an e-mail."],
      ["We look back", "The images taken over your site are downloaded and measured."],
      ["We go through the result", "We show you the findings with their dates and areas in the panel."],
    ],
  },
  form: {
    ad: "Full name",
    eposta: "E-mail",
    sirket: "Company",
    telefon: "Phone",
    istege: "(optional)",
    konum: "Site location",
    konumNot: "Coordinates, a map link, or the nearest town.",
    mesaj: "What would you like to know?",
    gonder: "Send",
    gonderiliyor: "Sending",
    tamam: "Your message has arrived. We will reply to the e-mail address you gave.",
    hata: "The message could not be sent. Your text is still here; try again or write to iletisim@oncuintelligence.com.",
    adHata: "Enter your name.",
    epostaHata: "Enter a valid e-mail address.",
    mesajHata: "Write a message of at least ten characters.",
    dogrula: "Please complete the security check.",
  },
  alt: {
    kim: "ÖNC Intelligence develops KutGöz, software that monitors energy sites with satellite data.",
    kollar: [
      ["KutGöz", [["Example site", "/en#ornek-saha"], ["What it finds", "/en#neleri-bulur"], ["Limitations", "/en#sinirlar"], ["Data sources", "/en#veri"]]],
      ["Company", [["Contact", "/en#iletisim"], ["Türkçe", "/"]]],
      ["Legal (Turkish)", [["KVKK", "/kvkk"], ["Privacy", "/gizlilik"], ["Terms of use", "/kullanim-sartlari"]]],
    ],
    pazar: "Ready-made packages",
    veri: "Images: modified Copernicus Sentinel data (2018–2026), processed by ÖNC Intelligence. The time of the pass was calculated from the start time in the product record and the orbital speed.",
  },
};

export const METIN: Record<Dil, Metin> = { tr, en };
