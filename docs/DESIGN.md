# ÖNC Intelligence sitesi: tasarım kuralları

Fikir: sayfa tek bir uydu geçişidir. Ziyaretçi Karadeniz'den Akdeniz'e uçuş yönünde iner, sonra tek bir sahaya bakar.
Havacılık belgesi gibi okunur: düz zemin, ince çizgi, ölçü ve birim, açık sınırlar. Süs yok.

## Görsel
- Bütün görseller sistemin indirdiği gerçek uydu görüntüleridir. Çizim, stok fotoğraf, üretilmiş görsel kullanılmaz.
- Başka firmaların santralleri yalnız yurt dışından, adı verilmeden ve "müşterimiz değildir" notuyla gösterilir.
- Panel görüntüsü (`public/panel`) panelin gerçek ekranıdır, örnek rapor (`public/ornek`) sistemin ürettiği PDF'nin kendisidir. İkisi de ana sayfadaki örnek sahanın arşivinden, 25 Aralık 2026'da alındı; panel ya da rapor değişirse yeniden alınır, elle düzeltilmez.
- Görüntü üstüne yalnız konumu gerçek olan şeyler çizilir: saha sınırı (beyaz), bulgu (#FFD0A0), enlem–boylam ağı, yer adı.
- Ton: `ton_serit.py` (yansıtım, üstel omuz, gama; doygunluk 0,80). Yapay keskinleştirme ve yapay çözünürlük artırma yok.

## Renk
| Ad | Değer | Yer |
|---|---|---|
| `--murekkep` | #17232E | yazı |
| `--ikincil` | #51606D | ikinci yazı |
| `--cizgi`, `--cizgi-koyu` | #D3DADF, #AEB9C2 | ayraç, denetim kenarı |
| `--zemin` | #EEF2F4 | açık zemin |
| `--lacivert` | #0B1F4B | düğme, bağlantı |
| `--deniz` | #0B111E | şeridin denizi, alt bölüm |
| `--dikkat` | #A8460F | bulgu ve hata yazısı |
| `--ot` | #4A6E35 | bitki eğrisi |

Gölge, parıltı, renk geçişi, buzlu cam yok. Köşe en çok 4 px.

## Yazı
Barlow 400, 500, 600; harita üstünde Barlow Semi Condensed 500 (`public/fonts`, OFL). Sular eğik yazılır.
Başlıkta yalnız ilk harf büyük; küçük üst başlık, nokta ayraçlı künye, bağlantı sonunda ok kullanılmaz. Rakamlar eşit genişlikte.

## Metin
- Yalnız kanıtlanan yazılır. Sayıların kaynağı `lib/site/metin.ts` başında durur.
- Bulgu "aday"dır. Görülemeyenler ana sayfada ayrı bölümdür ve kaldırılmaz.
- Türkçe ve İngilizce ana sayfa aynı bileşenden çıkar; bir dildeki değişiklik öbürüne de işlenir.

## Hareket
Yalnız iki yerde: açılışta şeridin yukarıdan aşağı taranması (1,7 sn, bir kez) ve kaydırmaya bağlı saat–enlem okuması.
`prefers-reduced-motion` açıksa tarama yoktur.
