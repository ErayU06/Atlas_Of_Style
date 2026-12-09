import type { Lang } from '@/types/country'
import type { Season } from './packing'
import type { CutPreference, Setting } from './style-prescription'

/**
 * Bavul listelerinin **genişletme katmanı**.
 *
 * Neden ayrı dosya: `packing.ts` yalnızca `tr`/`en` tutuyor, diğer dört dil
 * `packing-i18n-*.ts` kardeşlerinde ve iki dosyadaki sıra birebir eşleşmek
 * zorunda (`CLAUDE.md` → İçerik). Oraya madde eklemek, üç dosyada aynı anda
 * sıra bozmadan ilerlemeyi gerektirirdi. Burada her parça **altı dili
 * birlikte** taşıyor; eşleşme sorunu ortadan kalkıyor.
 *
 * Neden gerekti: her mevsim listesi tam beş maddeydi, yani çoğu mevsimde
 * bir üst, bir alt, bir ayakkabı. Gün gün kombin planı 100 ülke-mevsimin
 * 72'sinde beş gün boyunca **aynı** kombini veriyordu. Parça sayısı
 * artmadan planın çeşitlenmesi mümkün değil.
 *
 * `settings` ve `cuts` boş bırakılırsa parça her ortama ve her kesim
 * tercihine uygun sayılıyor — şal, şemsiye, bot gibi nötr parçalar böyle.
 */
export interface ExtraPiece {
  label: Record<Lang, string>
  /** Hangi ortamlara uygun; boş = hepsi. */
  settings: Setting[]
  /** Hangi kesim tercihine yakın; boş = hepsi. */
  cuts: CutPreference[]
}

export const packingExtended: Record<string, Partial<Record<Season, ExtraPiece[]>>> = {
  "turkiye": {
    spring: [
      { label: { tr: 'Pamuklu gömlek', en: 'Cotton shirt', zh: '棉衬衫', hi: 'सूती शर्ट', es: 'Camisa de algodón', ar: 'قميص قطني' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'İnce triko kazak', en: 'Fine knit jumper', zh: '薄针织衫', hi: 'बारीक बुना स्वेटर', es: 'Jersey fino', ar: 'سترة تريكو رفيعة' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Dar paça pantolon', en: 'Tapered trousers', zh: '锥形裤', hi: 'टेपर्ड ट्राउज़र', es: 'Pantalón pitillo', ar: 'بنطال ضيق الساق' }, settings: ['work', 'evening'], cuts: ['defined', 'fitted'] },
      { label: { tr: 'Deri loafer', en: 'Leather loafers', zh: '皮乐福鞋', hi: 'चमड़े के लोफ़र', es: 'Mocasines de piel', ar: 'حذاء لوفر جلدي' }, settings: ['work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Çapraz askılı çanta', en: 'Crossbody bag', zh: '斜挎包', hi: 'क्रॉसबॉडी बैग', es: 'Bolso bandolera', ar: 'حقيبة كتف قطرية' }, settings: [], cuts: [] },
    ],
    summer: [
      { label: { tr: 'Bol paça keten pantolon', en: 'Wide-leg linen trousers', zh: '阔腿亚麻裤', hi: 'चौड़े पाँयचे का लिनन ट्राउज़र', es: 'Pantalón de lino ancho', ar: 'بنطال كتان واسع' }, settings: ['casual', 'evening'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Kısa kollu polo', en: 'Short-sleeve polo', zh: '短袖Polo衫', hi: 'आधी बाँह का पोलो', es: 'Polo de manga corta', ar: 'قميص بولو قصير الكم' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Deri sandalet', en: 'Leather sandals', zh: '皮凉鞋', hi: 'चमड़े की सैंडल', es: 'Sandalias de piel', ar: 'صندل جلدي' }, settings: ['casual', 'evening'], cuts: [] },
      { label: { tr: 'Hafif pamuklu elbise', en: 'Light cotton dress', zh: '轻薄棉质连衣裙', hi: 'हल्की सूती ड्रेस', es: 'Vestido ligero de algodón', ar: 'فستان قطني خفيف' }, settings: ['casual', 'evening'], cuts: ['relaxed', 'defined'] },
      { label: { tr: 'Camiler için pamuklu şal', en: 'Cotton shawl for mosques', zh: '进清真寺用的棉披肩', hi: 'मस्जिद के लिए सूती शॉल', es: 'Chal de algodón para mezquitas', ar: 'شال قطني للمساجد' }, settings: [], cuts: [] },
    ],
    autumn: [
      { label: { tr: 'Yün blazer', en: 'Wool blazer', zh: '羊毛西装外套', hi: 'ऊनी ब्लेज़र', es: 'Blazer de lana', ar: 'بليزر صوفي' }, settings: ['work', 'evening'], cuts: ['defined', 'fitted'] },
      { label: { tr: 'Balıkçı yaka triko', en: 'Roll-neck knit', zh: '高领针织衫', hi: 'टर्टलनेक निट', es: 'Jersey de cuello alto', ar: 'تريكو برقبة عالية' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Kadife pantolon', en: 'Corduroy trousers', zh: '灯芯绒长裤', hi: 'कॉरडरॉय ट्राउज़र', es: 'Pantalón de pana', ar: 'بنطال مخملي مضلع' }, settings: ['casual', 'work'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Bilek botu', en: 'Ankle boots', zh: '短靴', hi: 'एंकल बूट', es: 'Botines', ar: 'بوت قصير' }, settings: ['casual', 'work', 'evening'], cuts: [] },
      { label: { tr: 'Yün atkı', en: 'Wool scarf', zh: '羊毛围巾', hi: 'ऊनी स्कार्फ़', es: 'Bufanda de lana', ar: 'وشاح صوفي' }, settings: [], cuts: [] },
    ],
    winter: [
      { label: { tr: 'Merino triko', en: 'Merino knit', zh: '美利奴针织衫', hi: 'मेरिनो निट', es: 'Jersey de merino', ar: 'تريكو ميرينو' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Astarlı yün pantolon', en: 'Lined wool trousers', zh: '夹层羊毛长裤', hi: 'अस्तर वाला ऊनी ट्राउज़र', es: 'Pantalón de lana forrado', ar: 'بنطال صوفي مبطّن' }, settings: ['work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Kapitone ceket', en: 'Quilted jacket', zh: '绗缝夹克', hi: 'रजाईदार जैकेट', es: 'Chaqueta acolchada', ar: 'جاكيت مبطّن' }, settings: ['casual', 'work'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Astarlı deri bot', en: 'Lined leather boots', zh: '夹层皮靴', hi: 'अस्तर वाले चमड़े के बूट', es: 'Botas de piel forradas', ar: 'بوت جلدي مبطّن' }, settings: [], cuts: [] },
      { label: { tr: 'Pazen gömlek', en: 'Flannel shirt', zh: '法兰绒衬衫', hi: 'फ़्लैनल शर्ट', es: 'Camisa de franela', ar: 'قميص فانيلا' }, settings: ['casual', 'work'], cuts: ['relaxed', 'straight'] },
    ],
  },
  "italy": {
    spring: [
      { label: { tr: 'Çizgili pamuklu gömlek', en: 'Striped cotton shirt', zh: '条纹棉衬衫', hi: 'धारीदार सूती शर्ट', es: 'Camisa de algodón a rayas', ar: 'قميص قطني مخطط' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Yapısız blazer', en: 'Unstructured blazer', zh: '无衬里西装外套', hi: 'बिना अस्तर का ब्लेज़र', es: 'Blazer sin estructura', ar: 'بليزر غير مبطّن' }, settings: ['work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Düz kesim chino', en: 'Straight chinos', zh: '直筒休闲裤', hi: 'सीधी चिनो', es: 'Chinos rectos', ar: 'بنطال تشينو مستقيم' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'Süet loafer', en: 'Suede loafers', zh: '绒面乐福鞋', hi: 'साबर लोफ़र', es: 'Mocasines de ante', ar: 'لوفر شامواه' }, settings: ['casual', 'work', 'evening'], cuts: [] },
      { label: { tr: 'İnce örgü triko', en: 'Fine-gauge knit', zh: '细针织衫', hi: 'बारीक निट', es: 'Punto fino', ar: 'تريكو ناعم' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
    ],
    summer: [
      { label: { tr: 'Keten pantolon', en: 'Linen trousers', zh: '亚麻长裤', hi: 'लिनन ट्राउज़र', es: 'Pantalón de lino', ar: 'بنطال كتان' }, settings: ['casual', 'evening'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Pamuklu polo', en: 'Cotton polo', zh: '棉Polo衫', hi: 'सूती पोलो', es: 'Polo de algodón', ar: 'بولو قطني' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Espadril', en: 'Espadrilles', zh: '麻底鞋', hi: 'एस्पाड्रिल', es: 'Alpargatas', ar: 'إسبادريل' }, settings: ['casual', 'evening'], cuts: [] },
      { label: { tr: 'Midi keten elbise', en: 'Midi linen dress', zh: '中长亚麻连衣裙', hi: 'मिडी लिनन ड्रेस', es: 'Vestido midi de lino', ar: 'فستان كتان ميدي' }, settings: ['casual', 'evening'], cuts: ['relaxed', 'defined'] },
      { label: { tr: 'Hasır şapka', en: 'Straw hat', zh: '草帽', hi: 'स्ट्रॉ हैट', es: 'Sombrero de paja', ar: 'قبعة قش' }, settings: ['casual'], cuts: [] },
    ],
    autumn: [
      { label: { tr: 'Yün balıkçı yaka', en: 'Wool roll-neck', zh: '羊毛高领衫', hi: 'ऊनी टर्टलनेक', es: 'Cuello alto de lana', ar: 'رقبة عالية صوفية' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Koyu düz jean', en: 'Dark straight jeans', zh: '深色直筒牛仔裤', hi: 'गहरी सीधी जीन्स', es: 'Vaqueros rectos oscuros', ar: 'جينز مستقيم داكن' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'Deve tüyü palto', en: 'Camel overcoat', zh: '驼色大衣', hi: 'कैमल ओवरकोट', es: 'Abrigo camel', ar: 'معطف جملي اللون' }, settings: ['work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Chelsea bot', en: 'Chelsea boots', zh: '切尔西靴', hi: 'चेल्सी बूट', es: 'Botines Chelsea', ar: 'بوت تشلسي' }, settings: ['casual', 'work', 'evening'], cuts: [] },
      { label: { tr: 'İpek eşarp', en: 'Silk scarf', zh: '丝巾', hi: 'रेशमी स्कार्फ़', es: 'Pañuelo de seda', ar: 'وشاح حريري' }, settings: ['work', 'evening'], cuts: [] },
    ],
    winter: [
      { label: { tr: 'Kaşmir triko', en: 'Cashmere knit', zh: '羊绒针织衫', hi: 'कश्मीरी निट', es: 'Punto de cachemira', ar: 'تريكو كشمير' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Yün pantolon', en: 'Wool trousers', zh: '羊毛长裤', hi: 'ऊनी ट्राउज़र', es: 'Pantalón de lana', ar: 'بنطال صوفي' }, settings: ['work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Dolgulu palto', en: 'Padded coat', zh: '填充大衣', hi: 'पैडेड कोट', es: 'Abrigo acolchado', ar: 'معطف محشو' }, settings: ['casual', 'work'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Deri eldiven', en: 'Leather gloves', zh: '皮手套', hi: 'चमड़े के दस्ताने', es: 'Guantes de piel', ar: 'قفازات جلدية' }, settings: [], cuts: [] },
      { label: { tr: 'Astarlı bot', en: 'Lined boots', zh: '夹层靴', hi: 'अस्तर वाले बूट', es: 'Botas forradas', ar: 'بوت مبطّن' }, settings: [], cuts: [] },
    ],
  },
  "france": {
    spring: [
      { label: { tr: 'Breton çizgili üst', en: 'Breton top', zh: '布列塔尼条纹衫', hi: 'ब्रेटन टॉप', es: 'Camiseta bretona', ar: 'تيشيرت بريتون' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Trençkot', en: 'Trench coat', zh: '风衣', hi: 'ट्रेंच कोट', es: 'Gabardina', ar: 'معطف ترنش' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Düz jean', en: 'Straight jeans', zh: '直筒牛仔裤', hi: 'सीधी जीन्स', es: 'Vaqueros rectos', ar: 'جينز مستقيم' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'Babet', en: 'Ballet flats', zh: '芭蕾平底鞋', hi: 'बैले फ़्लैट', es: 'Bailarinas', ar: 'حذاء باليرينا' }, settings: ['casual', 'work'], cuts: [] },
      { label: { tr: 'İpek fular', en: 'Silk neck scarf', zh: '丝质颈巾', hi: 'रेशमी नेक स्कार्फ़', es: 'Pañuelo de seda', ar: 'وشاح حريري للرقبة' }, settings: ['work', 'evening'], cuts: [] },
    ],
    summer: [
      { label: { tr: 'Keten gömlek elbise', en: 'Linen shirt dress', zh: '亚麻衬衫裙', hi: 'लिनन शर्ट ड्रेस', es: 'Vestido camisero de lino', ar: 'فستان قميص كتاني' }, settings: ['casual', 'work', 'evening'], cuts: ['relaxed', 'straight', 'defined'] },
      { label: { tr: 'Pamuklu tişört', en: 'Cotton tee', zh: '棉T恤', hi: 'सूती टी', es: 'Camiseta de algodón', ar: 'تيشيرت قطني' }, settings: ['casual'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Terzi işi şort', en: 'Tailored shorts', zh: '定制短裤', hi: 'टेलर्ड शॉर्ट्स', es: 'Shorts de vestir', ar: 'شورت مفصّل' }, settings: ['casual'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Deri sandalet', en: 'Leather sandals', zh: '皮凉鞋', hi: 'चमड़े की सैंडल', es: 'Sandalias de piel', ar: 'صندل جلدي' }, settings: ['casual', 'evening'], cuts: [] },
      { label: { tr: 'Hasır sepet çanta', en: 'Woven basket bag', zh: '编织篮包', hi: 'बुनी टोकरी बैग', es: 'Bolso cesta', ar: 'حقيبة سلة مضفورة' }, settings: ['casual'], cuts: [] },
    ],
    autumn: [
      { label: { tr: 'Yün blazer', en: 'Wool blazer', zh: '羊毛西装外套', hi: 'ऊनी ब्लेज़र', es: 'Blazer de lana', ar: 'بليزر صوفي' }, settings: ['work', 'evening'], cuts: ['defined', 'fitted'] },
      { label: { tr: 'İnce triko', en: 'Fine knit jumper', zh: '薄针织衫', hi: 'बारीक स्वेटर', es: 'Jersey fino', ar: 'جيرسيه ناعم' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Pileli midi etek', en: 'Pleated midi skirt', zh: '百褶中长裙', hi: 'प्लीटेड मिडी स्कर्ट', es: 'Falda midi plisada', ar: 'تنورة ميدي مطوية' }, settings: ['work', 'evening'], cuts: ['relaxed', 'defined'] },
      { label: { tr: 'Deri bilek botu', en: 'Leather ankle boots', zh: '皮短靴', hi: 'चमड़े के एंकल बूट', es: 'Botines de piel', ar: 'بوت جلدي قصير' }, settings: ['casual', 'work', 'evening'], cuts: [] },
      { label: { tr: 'Katlanır şemsiye', en: 'Compact umbrella', zh: '折叠伞', hi: 'छोटा छाता', es: 'Paraguas plegable', ar: 'مظلة صغيرة' }, settings: [], cuts: [] },
    ],
    winter: [
      { label: { tr: 'Yün palto', en: 'Wool overcoat', zh: '羊毛大衣', hi: 'ऊनी ओवरकोट', es: 'Abrigo de lana', ar: 'معطف صوفي' }, settings: ['work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Balıkçı yaka triko', en: 'Roll-neck knit', zh: '高领针织衫', hi: 'टर्टलनेक निट', es: 'Jersey de cuello alto', ar: 'تريكو برقبة عالية' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Koyu yün pantolon', en: 'Dark wool trousers', zh: '深色羊毛长裤', hi: 'गहरा ऊनी ट्राउज़र', es: 'Pantalón de lana oscuro', ar: 'بنطال صوفي داكن' }, settings: ['work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Deri bot', en: 'Leather boots', zh: '皮靴', hi: 'चमड़े के बूट', es: 'Botas de piel', ar: 'بوت جلدي' }, settings: [], cuts: [] },
      { label: { tr: 'Yün bere', en: 'Wool beanie', zh: '羊毛帽', hi: 'ऊनी बीनी', es: 'Gorro de lana', ar: 'قبعة صوفية' }, settings: ['casual'], cuts: [] },
    ],
  },
  "spain": {
    spring: [
      { label: { tr: 'İnce triko', en: 'Light knit jumper', zh: '薄针织衫', hi: 'हल्का स्वेटर', es: 'Jersey ligero', ar: 'تريكو خفيف' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Pamuklu gömlek', en: 'Cotton shirt', zh: '棉衬衫', hi: 'सूती शर्ट', es: 'Camisa de algodón', ar: 'قميص قطني' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Düz chino', en: 'Straight chinos', zh: '直筒休闲裤', hi: 'सीधी चिनो', es: 'Chinos rectos', ar: 'تشينو مستقيم' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'Deri sneaker', en: 'Leather sneakers', zh: '皮质运动鞋', hi: 'चमड़े के स्नीकर', es: 'Zapatillas de piel', ar: 'سنيكرز جلدي' }, settings: ['casual', 'work'], cuts: [] },
      { label: { tr: 'İnce eşarp', en: 'Light scarf', zh: '薄围巾', hi: 'हल्का स्कार्फ़', es: 'Pañuelo ligero', ar: 'وشاح خفيف' }, settings: [], cuts: [] },
    ],
    summer: [
      { label: { tr: 'Keten gömlek', en: 'Linen shirt', zh: '亚麻衬衫', hi: 'लिनन शर्ट', es: 'Camisa de lino', ar: 'قميص كتان' }, settings: ['casual', 'work', 'evening'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Dökümlü midi elbise', en: 'Flowing midi dress', zh: '飘逸中长裙', hi: 'बहती मिडी ड्रेस', es: 'Vestido midi vaporoso', ar: 'فستان ميدي انسيابي' }, settings: ['casual', 'evening'], cuts: ['relaxed', 'defined'] },
      { label: { tr: 'Pamuklu şort', en: 'Cotton shorts', zh: '棉短裤', hi: 'सूती शॉर्ट्स', es: 'Shorts de algodón', ar: 'شورت قطني' }, settings: ['casual'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Espadril', en: 'Espadrilles', zh: '麻底鞋', hi: 'एस्पाड्रिल', es: 'Alpargatas', ar: 'إسبادريل' }, settings: ['casual', 'evening'], cuts: [] },
      { label: { tr: 'Geniş kenarlı şapka', en: 'Wide-brimmed hat', zh: '宽檐帽', hi: 'चौड़ी किनार वाली टोपी', es: 'Sombrero de ala ancha', ar: 'قبعة عريضة الحافة' }, settings: ['casual'], cuts: [] },
    ],
    autumn: [
      { label: { tr: 'Süet ceket', en: 'Suede jacket', zh: '绒面夹克', hi: 'साबर जैकेट', es: 'Chaqueta de ante', ar: 'جاكيت شامواه' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'İnce örgü üst', en: 'Fine knit top', zh: '细针织上衣', hi: 'बारीक निट टॉप', es: 'Top de punto fino', ar: 'توب تريكو ناعم' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Koyu jean', en: 'Dark jeans', zh: '深色牛仔裤', hi: 'गहरी जीन्स', es: 'Vaqueros oscuros', ar: 'جينز داكن' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'Deri bot', en: 'Leather boots', zh: '皮靴', hi: 'चमड़े के बूट', es: 'Botas de piel', ar: 'بوت جلدي' }, settings: ['casual', 'work', 'evening'], cuts: [] },
      { label: { tr: 'İnce yağmurluk', en: 'Light raincoat', zh: '轻便雨衣', hi: 'हल्का रेनकोट', es: 'Impermeable ligero', ar: 'معطف مطر خفيف' }, settings: [], cuts: [] },
    ],
    winter: [
      { label: { tr: 'Yün palto', en: 'Wool coat', zh: '羊毛大衣', hi: 'ऊनी कोट', es: 'Abrigo de lana', ar: 'معطف صوفي' }, settings: ['work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Balıkçı yaka triko', en: 'Roll-neck knit', zh: '高领针织衫', hi: 'टर्टलनेक', es: 'Cuello alto', ar: 'رقبة عالية' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Kalın pantolon', en: 'Warm trousers', zh: '保暖长裤', hi: 'गर्म ट्राउज़र', es: 'Pantalón cálido', ar: 'بنطال دافئ' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Bilek botu', en: 'Ankle boots', zh: '短靴', hi: 'एंकल बूट', es: 'Botines', ar: 'بوت قصير' }, settings: [], cuts: [] },
      { label: { tr: 'Yün atkı', en: 'Wool scarf', zh: '羊毛围巾', hi: 'ऊनी स्कार्फ़', es: 'Bufanda de lana', ar: 'وشاح صوفي' }, settings: [], cuts: [] },
    ],
  },
  "greece": {
    spring: [
      { label: { tr: 'Pamuklu gömlek', en: 'Cotton shirt', zh: '棉衬衫', hi: 'सूती शर्ट', es: 'Camisa de algodón', ar: 'قميص قطني' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'İnce hırka', en: 'Light cardigan', zh: '薄开衫', hi: 'हल्का कार्डिगन', es: 'Cárdigan ligero', ar: 'كارديغان خفيف' }, settings: ['casual', 'work', 'evening'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Düz pantolon', en: 'Straight trousers', zh: '直筒长裤', hi: 'सीधा ट्राउज़र', es: 'Pantalón recto', ar: 'بنطال مستقيم' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'Yürüyüş sandaleti', en: 'Walking sandals', zh: '步行凉鞋', hi: 'वॉकिंग सैंडल', es: 'Sandalias de caminar', ar: 'صندل للمشي' }, settings: ['casual'], cuts: [] },
      { label: { tr: 'İnce rüzgarlık', en: 'Light windbreaker', zh: '薄风衣', hi: 'हल्की विंडब्रेकर', es: 'Cortavientos ligero', ar: 'سترة واقية خفيفة' }, settings: ['casual'], cuts: ['relaxed', 'straight'] },
    ],
    summer: [
      { label: { tr: 'Keten pantolon', en: 'Linen trousers', zh: '亚麻长裤', hi: 'लिनन ट्राउज़र', es: 'Pantalón de lino', ar: 'بنطال كتان' }, settings: ['casual', 'evening'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Pamuklu yazlık elbise', en: 'Cotton sundress', zh: '棉质太阳裙', hi: 'सूती सनड्रेस', es: 'Vestido de algodón', ar: 'فستان صيفي قطني' }, settings: ['casual', 'evening'], cuts: ['relaxed', 'defined'] },
      { label: { tr: 'Nefes alan tişört', en: 'Breathable tee', zh: '透气T恤', hi: 'साँस लेने वाली टी', es: 'Camiseta transpirable', ar: 'تيشيرت يتنفس' }, settings: ['casual'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Deri sandalet', en: 'Leather sandals', zh: '皮凉鞋', hi: 'चमड़े की सैंडल', es: 'Sandalias de piel', ar: 'صندل جلدي' }, settings: ['casual', 'evening'], cuts: [] },
      { label: { tr: 'Manastırlar için pamuklu şal', en: 'Cotton shawl for monasteries', zh: '进修道院用的棉披肩', hi: 'मठ के लिए सूती शॉल', es: 'Chal de algodón para monasterios', ar: 'شال قطني للأديرة' }, settings: [], cuts: [] },
    ],
    autumn: [
      { label: { tr: 'Triko kazak', en: 'Knit jumper', zh: '针织毛衣', hi: 'बुना स्वेटर', es: 'Jersey de punto', ar: 'سترة تريكو' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Pamuklu gömlek', en: 'Cotton shirt', zh: '棉衬衫', hi: 'सूती शर्ट', es: 'Camisa de algodón', ar: 'قميص قطني' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Düz jean', en: 'Straight jeans', zh: '直筒牛仔裤', hi: 'सीधी जीन्स', es: 'Vaqueros rectos', ar: 'جينز مستقيم' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'Bilek botu', en: 'Ankle boots', zh: '短靴', hi: 'एंकल बूट', es: 'Botines', ar: 'بوت قصير' }, settings: ['casual', 'work', 'evening'], cuts: [] },
      { label: { tr: 'İnce yağmurluk', en: 'Light rain jacket', zh: '轻便雨夹克', hi: 'हल्की रेन जैकेट', es: 'Chaqueta de lluvia ligera', ar: 'جاكيت مطر خفيف' }, settings: [], cuts: [] },
    ],
    winter: [
      { label: { tr: 'Yün triko', en: 'Wool knit', zh: '羊毛针织衫', hi: 'ऊनी निट', es: 'Punto de lana', ar: 'تريكو صوفي' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Kalın pantolon', en: 'Warm trousers', zh: '保暖长裤', hi: 'गर्म ट्राउज़र', es: 'Pantalón cálido', ar: 'بنطال دافئ' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Dolgulu ceket', en: 'Padded jacket', zh: '填充夹克', hi: 'पैडेड जैकेट', es: 'Chaqueta acolchada', ar: 'جاكيت محشو' }, settings: ['casual', 'work'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Su geçirmez bot', en: 'Waterproof boots', zh: '防水靴', hi: 'वॉटरप्रूफ़ बूट', es: 'Botas impermeables', ar: 'بوت مقاوم للماء' }, settings: [], cuts: [] },
      { label: { tr: 'Yün atkı', en: 'Wool scarf', zh: '羊毛围巾', hi: 'ऊनी स्कार्फ़', es: 'Bufanda de lana', ar: 'وشاح صوفي' }, settings: [], cuts: [] },
    ],
  },
  "united-kingdom": {
    spring: [
      { label: { tr: 'İnce trençkot', en: 'Light trench coat', zh: '轻薄风衣', hi: 'हल्का ट्रेंच कोट', es: 'Gabardina ligera', ar: 'معطف ترنش خفيف' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'İnce triko', en: 'Fine knit jumper', zh: '薄针织衫', hi: 'बारीक स्वेटर', es: 'Jersey fino', ar: 'جيرسيه ناعم' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Düz jean', en: 'Straight jeans', zh: '直筒牛仔裤', hi: 'सीधी जीन्स', es: 'Vaqueros rectos', ar: 'جينز مستقيم' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'Su geçirmez sneaker', en: 'Waterproof trainers', zh: '防水运动鞋', hi: 'वॉटरप्रूफ़ ट्रेनर', es: 'Zapatillas impermeables', ar: 'حذاء رياضي مقاوم للماء' }, settings: ['casual'], cuts: [] },
      { label: { tr: 'Katlanır şemsiye', en: 'Compact umbrella', zh: '折叠伞', hi: 'छोटा छाता', es: 'Paraguas plegable', ar: 'مظلة صغيرة' }, settings: [], cuts: [] },
    ],
    summer: [
      { label: { tr: 'Pamuklu gömlek', en: 'Cotton shirt', zh: '棉衬衫', hi: 'सूती शर्ट', es: 'Camisa de algodón', ar: 'قميص قطني' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'İnce hırka', en: 'Light knit cardigan', zh: '薄开衫', hi: 'हल्का कार्डिगन', es: 'Cárdigan ligero', ar: 'كارديغان خفيف' }, settings: ['casual', 'work', 'evening'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Chino pantolon', en: 'Chinos', zh: '休闲裤', hi: 'चिनो', es: 'Chinos', ar: 'تشينو' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'Deri sneaker', en: 'Leather trainers', zh: '皮质运动鞋', hi: 'चमड़े के ट्रेनर', es: 'Zapatillas de piel', ar: 'حذاء رياضي جلدي' }, settings: ['casual', 'work'], cuts: [] },
      { label: { tr: 'İnce yağmurluk', en: 'Light rain jacket', zh: '轻便雨夹克', hi: 'हल्की रेन जैकेट', es: 'Chaqueta de lluvia ligera', ar: 'جاكيت مطر خفيف' }, settings: [], cuts: [] },
    ],
    autumn: [
      { label: { tr: 'Yün blazer', en: 'Wool blazer', zh: '羊毛西装外套', hi: 'ऊनी ब्लेज़र', es: 'Blazer de lana', ar: 'بليزر صوفي' }, settings: ['work', 'evening'], cuts: ['defined', 'fitted'] },
      { label: { tr: 'Kuzu yünü kazak', en: 'Lambswool jumper', zh: '羔羊毛毛衣', hi: 'लैम्ब्सवूल स्वेटर', es: 'Jersey de lana de cordero', ar: 'سترة صوف الحمل' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Kadife pantolon', en: 'Corduroy trousers', zh: '灯芯绒长裤', hi: 'कॉरडरॉय ट्राउज़र', es: 'Pantalón de pana', ar: 'بنطال مخملي مضلع' }, settings: ['casual', 'work'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Su geçirmez bot', en: 'Waterproof boots', zh: '防水靴', hi: 'वॉटरप्रूफ़ बूट', es: 'Botas impermeables', ar: 'بوت مقاوم للماء' }, settings: ['casual', 'work'], cuts: [] },
      { label: { tr: 'Yün atkı', en: 'Wool scarf', zh: '羊毛围巾', hi: 'ऊनी स्कार्फ़', es: 'Bufanda de lana', ar: 'وشاح صوفي' }, settings: [], cuts: [] },
    ],
    winter: [
      { label: { tr: 'Yün palto', en: 'Wool overcoat', zh: '羊毛大衣', hi: 'ऊनी ओवरकोट', es: 'Abrigo de lana', ar: 'معطف صوفي' }, settings: ['work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Balıkçı yaka triko', en: 'Roll-neck knit', zh: '高领针织衫', hi: 'टर्टलनेक निट', es: 'Cuello alto de punto', ar: 'تريكو برقبة عالية' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Astarlı pantolon', en: 'Lined trousers', zh: '夹层长裤', hi: 'अस्तर वाला ट्राउज़र', es: 'Pantalón forrado', ar: 'بنطال مبطّن' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Deri eldiven', en: 'Leather gloves', zh: '皮手套', hi: 'चमड़े के दस्ताने', es: 'Guantes de piel', ar: 'قفازات جلدية' }, settings: [], cuts: [] },
      { label: { tr: 'Su geçirmez bot', en: 'Waterproof boots', zh: '防水靴', hi: 'वॉटरप्रूफ़ बूट', es: 'Botas impermeables', ar: 'بوت مقاوم للماء' }, settings: [], cuts: [] },
    ],
  },
  "germany": {
    spring: [
      { label: { tr: 'İnce yağmurluk', en: 'Light rain jacket', zh: '轻便雨夹克', hi: 'हल्की रेन जैकेट', es: 'Chaqueta de lluvia ligera', ar: 'جاكيت مطر خفيف' }, settings: ['casual'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Pamuklu gömlek', en: 'Cotton shirt', zh: '棉衬衫', hi: 'सूती शर्ट', es: 'Camisa de algodón', ar: 'قميص قطني' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Düz jean', en: 'Straight jeans', zh: '直筒牛仔裤', hi: 'सीधी जीन्स', es: 'Vaqueros rectos', ar: 'جينز مستقيم' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'Yürüyüş sneakerı', en: 'Walking trainers', zh: '步行运动鞋', hi: 'वॉकिंग ट्रेनर', es: 'Zapatillas de caminar', ar: 'حذاء رياضي للمشي' }, settings: ['casual'], cuts: [] },
      { label: { tr: 'İnce triko', en: 'Fine knit jumper', zh: '薄针织衫', hi: 'बारीक स्वेटर', es: 'Jersey fino', ar: 'جيرسيه ناعم' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
    ],
    summer: [
      { label: { tr: 'Nefes alan tişört', en: 'Breathable tee', zh: '透气T恤', hi: 'साँस लेने वाली टी', es: 'Camiseta transpirable', ar: 'تيشيرت يتنفس' }, settings: ['casual'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Pamuklu şort', en: 'Cotton shorts', zh: '棉短裤', hi: 'सूती शॉर्ट्स', es: 'Shorts de algodón', ar: 'شورت قطني' }, settings: ['casual'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Keten gömlek', en: 'Linen shirt', zh: '亚麻衬衫', hi: 'लिनन शर्ट', es: 'Camisa de lino', ar: 'قميص كتان' }, settings: ['casual', 'work', 'evening'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Deri sneaker', en: 'Leather trainers', zh: '皮质运动鞋', hi: 'चमड़े के ट्रेनर', es: 'Zapatillas de piel', ar: 'حذاء رياضي جلدي' }, settings: ['casual', 'work'], cuts: [] },
      { label: { tr: 'İnce hırka', en: 'Light cardigan', zh: '薄开衫', hi: 'हल्का कार्डिगन', es: 'Cárdigan ligero', ar: 'كارديغان خفيف' }, settings: ['casual', 'work', 'evening'], cuts: ['relaxed', 'straight'] },
    ],
    autumn: [
      { label: { tr: 'Yün kazak', en: 'Wool jumper', zh: '羊毛毛衣', hi: 'ऊनी स्वेटर', es: 'Jersey de lana', ar: 'سترة صوفية' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Kadife pantolon', en: 'Corduroy trousers', zh: '灯芯绒长裤', hi: 'कॉरडरॉय ट्राउज़र', es: 'Pantalón de pana', ar: 'بنطال مخملي مضلع' }, settings: ['casual', 'work'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Kapitone ceket', en: 'Quilted jacket', zh: '绗缝夹克', hi: 'रजाईदार जैकेट', es: 'Chaqueta acolchada', ar: 'جاكيت مبطّن' }, settings: ['casual', 'work'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Su geçirmez bot', en: 'Waterproof boots', zh: '防水靴', hi: 'वॉटरप्रूफ़ बूट', es: 'Botas impermeables', ar: 'بوت مقاوم للماء' }, settings: ['casual', 'work'], cuts: [] },
      { label: { tr: 'Yün atkı', en: 'Wool scarf', zh: '羊毛围巾', hi: 'ऊनी स्कार्फ़', es: 'Bufanda de lana', ar: 'وشاح صوفي' }, settings: [], cuts: [] },
    ],
    winter: [
      { label: { tr: 'Kaz tüyü mont', en: 'Down coat', zh: '羽绒大衣', hi: 'डाउन कोट', es: 'Abrigo de plumas', ar: 'معطف ريش' }, settings: ['casual', 'work'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Merino triko', en: 'Merino knit', zh: '美利奴针织衫', hi: 'मेरिनो निट', es: 'Punto de merino', ar: 'تريكو ميرينو' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Astarlı pantolon', en: 'Lined trousers', zh: '夹层长裤', hi: 'अस्तर वाला ट्राउज़र', es: 'Pantalón forrado', ar: 'بنطال مبطّن' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Kışlık bot', en: 'Winter boots', zh: '冬靴', hi: 'सर्दी के बूट', es: 'Botas de invierno', ar: 'بوت شتوي' }, settings: [], cuts: [] },
      { label: { tr: 'Yün bere', en: 'Wool beanie', zh: '羊毛帽', hi: 'ऊनी बीनी', es: 'Gorro de lana', ar: 'قبعة صوفية' }, settings: ['casual'], cuts: [] },
    ],
  },
  "japan": {
    spring: [
      { label: { tr: 'İnce trençkot', en: 'Light trench coat', zh: '轻薄风衣', hi: 'हल्का ट्रेंच कोट', es: 'Gabardina ligera', ar: 'معطف ترنش خفيف' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'İnce örgü üst', en: 'Fine knit top', zh: '细针织上衣', hi: 'बारीक निट टॉप', es: 'Top de punto fino', ar: 'توب تريكو ناعم' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Düz pantolon', en: 'Straight trousers', zh: '直筒长裤', hi: 'सीधा ट्राउज़र', es: 'Pantalón recto', ar: 'بنطال مستقيم' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'Kolay çıkan sneaker', en: 'Slip-on trainers', zh: '易穿脱运动鞋', hi: 'स्लिप-ऑन ट्रेनर', es: 'Zapatillas sin cordones', ar: 'حذاء رياضي سهل الخلع' }, settings: ['casual', 'work'], cuts: [] },
      { label: { tr: 'Tapınaklar için temiz çorap', en: 'Clean socks for temples', zh: '进寺庙用的干净袜子', hi: 'मंदिर के लिए साफ़ मोज़े', es: 'Calcetines limpios para templos', ar: 'جوارب نظيفة للمعابد' }, settings: [], cuts: [] },
    ],
    summer: [
      { label: { tr: 'Nefes alan pamuklu gömlek', en: 'Breathable cotton shirt', zh: '透气棉衬衫', hi: 'साँस लेने वाली सूती शर्ट', es: 'Camisa de algodón transpirable', ar: 'قميص قطني يتنفس' }, settings: ['casual', 'work'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'İnce keten pantolon', en: 'Light linen trousers', zh: '薄亚麻长裤', hi: 'हल्का लिनन ट्राउज़र', es: 'Pantalón de lino ligero', ar: 'بنطال كتان خفيف' }, settings: ['casual', 'evening'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Kısa kollu triko', en: 'Short-sleeve knit', zh: '短袖针织衫', hi: 'आधी बाँह का निट', es: 'Punto de manga corta', ar: 'تريكو قصير الكم' }, settings: ['casual', 'work'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Kolay çıkan ayakkabı', en: 'Slip-on shoes', zh: '易穿脱鞋', hi: 'स्लिप-ऑन जूते', es: 'Zapatos sin cordones', ar: 'حذاء سهل الخلع' }, settings: ['casual', 'work', 'evening'], cuts: [] },
      { label: { tr: 'Katlanır yelpaze', en: 'Folding fan', zh: '折扇', hi: 'तह होने वाला पंखा', es: 'Abanico plegable', ar: 'مروحة يدوية قابلة للطي' }, settings: ['casual'], cuts: [] },
    ],
    autumn: [
      { label: { tr: 'Yün triko', en: 'Wool knit', zh: '羊毛针织衫', hi: 'ऊनी निट', es: 'Punto de lana', ar: 'تريكو صوفي' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Koyu düz pantolon', en: 'Dark straight trousers', zh: '深色直筒长裤', hi: 'गहरा सीधा ट्राउज़र', es: 'Pantalón recto oscuro', ar: 'بنطال مستقيم داكن' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Yapısız blazer', en: 'Unstructured blazer', zh: '无衬里西装外套', hi: 'बिना अस्तर का ब्लेज़र', es: 'Blazer sin estructura', ar: 'بليزر غير مبطّن' }, settings: ['work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Deri loafer', en: 'Leather loafers', zh: '皮乐福鞋', hi: 'चमड़े के लोफ़र', es: 'Mocasines de piel', ar: 'لوفر جلدي' }, settings: ['casual', 'work', 'evening'], cuts: [] },
      { label: { tr: 'İnce eşarp', en: 'Light scarf', zh: '薄围巾', hi: 'हल्का स्कार्फ़', es: 'Pañuelo ligero', ar: 'وشاح خفيف' }, settings: [], cuts: [] },
    ],
    winter: [
      { label: { tr: 'Termal içlik', en: 'Thermal base layer', zh: '保暖内衣', hi: 'थर्मल बेस लेयर', es: 'Capa térmica', ar: 'طبقة حرارية داخلية' }, settings: [], cuts: [] },
      { label: { tr: 'Merino triko', en: 'Merino knit', zh: '美利奴针织衫', hi: 'मेरिनो निट', es: 'Punto de merino', ar: 'تريكو ميرينو' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Yün pantolon', en: 'Wool trousers', zh: '羊毛长裤', hi: 'ऊनी ट्राउज़र', es: 'Pantalón de lana', ar: 'بنطال صوفي' }, settings: ['work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Dolgulu palto', en: 'Padded coat', zh: '填充大衣', hi: 'पैडेड कोट', es: 'Abrigo acolchado', ar: 'معطف محشو' }, settings: ['casual', 'work'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Astarlı bot', en: 'Lined boots', zh: '夹层靴', hi: 'अस्तर वाले बूट', es: 'Botas forradas', ar: 'بوت مبطّن' }, settings: [], cuts: [] },
    ],
  },
  "united-states": {
    spring: [
      { label: { tr: 'Pamuklu gömlek', en: 'Cotton shirt', zh: '棉衬衫', hi: 'सूती शर्ट', es: 'Camisa de algodón', ar: 'قميص قطني' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'İnce ceket', en: 'Light jacket', zh: '薄夹克', hi: 'हल्की जैकेट', es: 'Chaqueta ligera', ar: 'جاكيت خفيف' }, settings: ['casual', 'work'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Düz jean', en: 'Straight jeans', zh: '直筒牛仔裤', hi: 'सीधी जीन्स', es: 'Vaqueros rectos', ar: 'جينز مستقيم' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'Yürüyüş sneakerı', en: 'Walking trainers', zh: '步行运动鞋', hi: 'वॉकिंग ट्रेनर', es: 'Zapatillas de caminar', ar: 'حذاء رياضي للمشي' }, settings: ['casual'], cuts: [] },
      { label: { tr: 'İnce triko', en: 'Fine knit jumper', zh: '薄针织衫', hi: 'बारीक स्वेटर', es: 'Jersey fino', ar: 'جيرسيه ناعم' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
    ],
    summer: [
      { label: { tr: 'Nefes alan tişört', en: 'Breathable tee', zh: '透气T恤', hi: 'साँस लेने वाली टी', es: 'Camiseta transpirable', ar: 'تيشيرت يتنفس' }, settings: ['casual'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Pamuklu şort', en: 'Cotton shorts', zh: '棉短裤', hi: 'सूती शॉर्ट्स', es: 'Shorts de algodón', ar: 'شورت قطني' }, settings: ['casual'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Keten gömlek', en: 'Linen shirt', zh: '亚麻衬衫', hi: 'लिनन शर्ट', es: 'Camisa de lino', ar: 'قميص كتان' }, settings: ['casual', 'work', 'evening'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Klima için ince katman', en: 'Light layer for air conditioning', zh: '空调用薄外搭', hi: 'एसी के लिए हल्की लेयर', es: 'Capa ligera para el aire acondicionado', ar: 'طبقة خفيفة للتكييف' }, settings: [], cuts: [] },
      { label: { tr: 'Deri sandalet', en: 'Leather sandals', zh: '皮凉鞋', hi: 'चमड़े की सैंडल', es: 'Sandalias de piel', ar: 'صندل جلدي' }, settings: ['casual', 'evening'], cuts: [] },
    ],
    autumn: [
      { label: { tr: 'Yün kazak', en: 'Wool jumper', zh: '羊毛毛衣', hi: 'ऊनी स्वेटर', es: 'Jersey de lana', ar: 'سترة صوفية' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Koyu jean', en: 'Dark jeans', zh: '深色牛仔裤', hi: 'गहरी जीन्स', es: 'Vaqueros oscuros', ar: 'جينز داكن' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'Kapitone ceket', en: 'Quilted jacket', zh: '绗缝夹克', hi: 'रजाईदार जैकेट', es: 'Chaqueta acolchada', ar: 'جاكيت مبطّن' }, settings: ['casual', 'work'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Deri bot', en: 'Leather boots', zh: '皮靴', hi: 'चमड़े के बूट', es: 'Botas de piel', ar: 'بوت جلدي' }, settings: ['casual', 'work', 'evening'], cuts: [] },
      { label: { tr: 'İnce eşarp', en: 'Light scarf', zh: '薄围巾', hi: 'हल्का स्कार्फ़', es: 'Pañuelo ligero', ar: 'وشاح خفيف' }, settings: [], cuts: [] },
    ],
    winter: [
      { label: { tr: 'Kaz tüyü mont', en: 'Down coat', zh: '羽绒大衣', hi: 'डाउन कोट', es: 'Abrigo de plumas', ar: 'معطف ريش' }, settings: ['casual', 'work'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Termal içlik', en: 'Thermal base layer', zh: '保暖内衣', hi: 'थर्मल बेस लेयर', es: 'Capa térmica', ar: 'طبقة حرارية داخلية' }, settings: [], cuts: [] },
      { label: { tr: 'Yün pantolon', en: 'Wool trousers', zh: '羊毛长裤', hi: 'ऊनी ट्राउज़र', es: 'Pantalón de lana', ar: 'بنطال صوفي' }, settings: ['work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Kışlık bot', en: 'Winter boots', zh: '冬靴', hi: 'सर्दी के बूट', es: 'Botas de invierno', ar: 'بوت شتوي' }, settings: [], cuts: [] },
      { label: { tr: 'Yün bere', en: 'Wool beanie', zh: '羊毛帽', hi: 'ऊनी बीनी', es: 'Gorro de lana', ar: 'قبعة صوفية' }, settings: ['casual'], cuts: [] },
    ],
  },
  "portugal": {
    spring: [
      { label: { tr: 'İnce triko', en: 'Light knit jumper', zh: '薄针织衫', hi: 'हल्का स्वेटर', es: 'Jersey ligero', ar: 'تريكو خفيف' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Pamuklu gömlek', en: 'Cotton shirt', zh: '棉衬衫', hi: 'सूती शर्ट', es: 'Camisa de algodón', ar: 'قميص قطني' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Düz chino', en: 'Straight chinos', zh: '直筒休闲裤', hi: 'सीधी चिनो', es: 'Chinos rectos', ar: 'تشينو مستقيم' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'Kaymaz yürüyüş ayakkabısı', en: 'Grippy walking shoes', zh: '防滑步行鞋', hi: 'पकड़ वाले वॉकिंग शूज़', es: 'Calzado antideslizante', ar: 'حذاء مشي مانع للانزلاق' }, settings: ['casual'], cuts: [] },
      { label: { tr: 'İnce rüzgarlık', en: 'Light windbreaker', zh: '薄风衣', hi: 'हल्की विंडब्रेकर', es: 'Cortavientos ligero', ar: 'سترة واقية خفيفة' }, settings: ['casual'], cuts: ['relaxed', 'straight'] },
    ],
    summer: [
      { label: { tr: 'Keten gömlek', en: 'Linen shirt', zh: '亚麻衬衫', hi: 'लिनन शर्ट', es: 'Camisa de lino', ar: 'قميص كتان' }, settings: ['casual', 'work', 'evening'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Pamuklu yazlık elbise', en: 'Cotton sundress', zh: '棉质太阳裙', hi: 'सूती सनड्रेस', es: 'Vestido de algodón', ar: 'فستان صيفي قطني' }, settings: ['casual', 'evening'], cuts: ['relaxed', 'defined'] },
      { label: { tr: 'Pamuklu şort', en: 'Cotton shorts', zh: '棉短裤', hi: 'सूती शॉर्ट्स', es: 'Shorts de algodón', ar: 'شورت قطني' }, settings: ['casual'], cuts: ['relaxed', 'straight'] },
      { label: { tr: 'Deri sandalet', en: 'Leather sandals', zh: '皮凉鞋', hi: 'चमड़े की सैंडल', es: 'Sandalias de piel', ar: 'صندل جلدي' }, settings: ['casual', 'evening'], cuts: [] },
      { label: { tr: 'Atlantik rüzgarı için ince katman', en: 'Light layer for the Atlantic wind', zh: '防大西洋海风的薄外搭', hi: 'अटलांटिक हवा के लिए हल्की लेयर', es: 'Capa ligera para el viento atlántico', ar: 'طبقة خفيفة لرياح الأطلسي' }, settings: [], cuts: [] },
    ],
    autumn: [
      { label: { tr: 'Triko kazak', en: 'Knit jumper', zh: '针织毛衣', hi: 'बुना स्वेटर', es: 'Jersey de punto', ar: 'سترة تريكو' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Düz jean', en: 'Straight jeans', zh: '直筒牛仔裤', hi: 'सीधी जीन्स', es: 'Vaqueros rectos', ar: 'جينز مستقيم' }, settings: ['casual', 'work'], cuts: ['straight'] },
      { label: { tr: 'İnce yağmurluk', en: 'Light raincoat', zh: '轻便雨衣', hi: 'हल्का रेनकोट', es: 'Impermeable ligero', ar: 'معطف مطر خفيف' }, settings: [], cuts: [] },
      { label: { tr: 'Bilek botu', en: 'Ankle boots', zh: '短靴', hi: 'एंकल बूट', es: 'Botines', ar: 'بوت قصير' }, settings: ['casual', 'work', 'evening'], cuts: [] },
      { label: { tr: 'Pamuklu gömlek', en: 'Cotton shirt', zh: '棉衬衫', hi: 'सूती शर्ट', es: 'Camisa de algodón', ar: 'قميص قطني' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
    ],
    winter: [
      { label: { tr: 'Yün palto', en: 'Wool coat', zh: '羊毛大衣', hi: 'ऊनी कोट', es: 'Abrigo de lana', ar: 'معطف صوفي' }, settings: ['work', 'evening'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Yün triko', en: 'Wool knit', zh: '羊毛针织衫', hi: 'ऊनी निट', es: 'Punto de lana', ar: 'تريكو صوفي' }, settings: ['casual', 'work', 'evening'], cuts: ['straight', 'defined', 'fitted'] },
      { label: { tr: 'Kalın pantolon', en: 'Warm trousers', zh: '保暖长裤', hi: 'गर्म ट्राउज़र', es: 'Pantalón cálido', ar: 'بنطال دافئ' }, settings: ['casual', 'work'], cuts: ['straight', 'defined'] },
      { label: { tr: 'Su geçirmez bot', en: 'Waterproof boots', zh: '防水靴', hi: 'वॉटरप्रूफ़ बूट', es: 'Botas impermeables', ar: 'بوت مقاوم للماء' }, settings: [], cuts: [] },
      { label: { tr: 'Yün atkı', en: 'Wool scarf', zh: '羊毛围巾', hi: 'ऊनी स्कार्फ़', es: 'Bufanda de lana', ar: 'وشاح صوفي' }, settings: [], cuts: [] },
    ],
  },
}
