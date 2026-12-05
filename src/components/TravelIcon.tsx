import {
  Ban,
  Beer,
  CameraOff,
  Clock,
  Coffee,
  CupSoda,
  Flag,
  Flower2,
  Hand,
  Handshake,
  Languages,
  Landmark,
  Mountain,
  MoveHorizontal,
  Music,
  QrCode,
  Shirt,
  Store,
  Sun,
  Tag,
  Users,
  UtensilsCrossed,
  VolumeX,
  Wallet,
  type LucideProps,
} from "lucide-react";
import type { TravelIconName } from "@/data/travel-icons";

/**
 * İki simge lucide'de yok, elde çizildi. Ölçüler lucide'nin kendi
 * kuralına uyuyor — 24×24 kutu, akan uç, yuvarlak başlık — yoksa aynı
 * satırdaki diğer simgelerin yanında kalınlığı tutmuyor.
 */
function Chopsticks({ size = 24, strokeWidth = 2, ...rest }: LucideProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {/* İki çubuk: uçları aşağıda birbirine yaklaşıyor. Gerçek çubuk da
          uca doğru inceldiği için bu daralma simgeyi iki eğik çizgiden
          ayıran tek ipucu — paralel çizilince okunmuyor. Üstte bir tutuş
          bandı da denendi, simge kapalı bir kaba benzedi; iki çizgi tek
          başına daha iyi okunuyor. */}
      <path d="M6.5 3.5 11 20.5" />
      <path d="M16.5 3.5 13.5 20.5" />
    </svg>
  );
}

function Shoe({ size = 24, strokeWidth = 2, ...rest }: LucideProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {/* Yandan bir ayakkabı: solda ökçe yükseliyor, sağda burun
          yuvarlanıyor, altta taban. Küçük boyutta tanınması için bilek
          ile burun arasındaki basamak abartıldı. */}
      <path d="M3 19v-8a1 1 0 0 1 1-1h2l3.5 3H16a6 6 0 0 1 6 6Z" />
      <path d="M9.5 13v2.5" />
    </svg>
  );
}

const ICONS: Record<TravelIconName, React.ComponentType<LucideProps>> = {
  shirt: Shirt,
  greeting: Handshake,
  bill: Wallet,
  hand: Hand,
  clock: Clock,
  table: UtensilsCrossed,
  chopsticks: Chopsticks,
  shoes: Shoe,
  quiet: VolumeX,
  music: Music,
  language: Languages,
  photo: CameraOff,
  sacred: Landmark,
  people: Users,
  festival: Flower2,
  coffee: Coffee,
  drink: CupSoda,
  rounds: Beer,
  flag: Flag,
  outdoors: Mountain,
  pay: QrCode,
  price: Tag,
  sun: Sun,
  headshake: MoveHorizontal,
  avoid: Ban,
  shop: Store,
};

export default function TravelIcon({
  name,
  ...props
}: { name: TravelIconName } & LucideProps) {
  const Icon = ICONS[name];
  return <Icon {...props} />;
}
