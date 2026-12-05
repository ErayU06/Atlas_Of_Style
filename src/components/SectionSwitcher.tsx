import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type SectionTab = { key: string; label: string };

/**
 * Bir sayfanın bölümleri arasındaki geçiş şeridi.
 *
 * Ülke sayfası eskiden tek bir uzun sütundu: tanıtım, dönemler, şehirler,
 * imzalar ve beş bölüm duvar metni alt alta. Yemek, görgü ve duraklar da
 * aynı sütuna eklenince sayfa okunacak bir metne dönüyordu. Bölümler
 * ayrılmadı — **aynı sayfada kaldı**, ama aynı anda yalnızca biri açık ve
 * aralarında bu şeritle geçiliyor.
 *
 * Seçim adres satırında (`?b=…`) duruyor: geri tuşu bir önceki bölüme
 * dönüyor ve bölüm bağlantısı paylaşılabiliyor; buna karşılık rota
 * değişmediği için sayfa yeniden kurulmuyor ve kapak fotoğrafı yerinde
 * kalıyor.
 *
 * Şerit yapışkan: uzun bir bölümün ortasındayken diğerine geçmek için
 * yukarı kaydırmak gerekmiyor.
 */
export default function SectionSwitcher({
  tabs,
  active,
  onSelect,
  label,
}: {
  tabs: SectionTab[];
  active: string;
  onSelect: (key: string) => void;
  label: string;
}) {
  const strip = useRef<HTMLDivElement>(null);

  // Seçili sekme şeridin görünmeyen ucunda kalabiliyor (yedi bölüm, 390
  // piksel ekran). Seçim değişince kendi kendini ortaya çekiyor.
  useEffect(() => {
    const el = strip.current?.querySelector<HTMLElement>('[data-active="true"]');
    el?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [active]);

  return (
    <div className="sticky top-0 z-30 bg-atlas-paper/85 backdrop-blur-xl">
      <div
        ref={strip}
        role="tablist"
        aria-label={label}
        className="no-scrollbar flex gap-1.5 overflow-x-auto px-5 py-3"
      >
        {tabs.map(tab => {
          const on = tab.key === active;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={on}
              data-active={on}
              onClick={() => onSelect(tab.key)}
              className={cn(
                "tap shrink-0 rounded-full border px-4 py-2 text-small font-semibold transition-colors",
                on
                  ? "border-atlas-clay bg-atlas-clay text-white shadow-card"
                  : "border-atlas-line bg-atlas-surface text-atlas-muted"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div className="h-px bg-atlas-line" />
    </div>
  );
}
