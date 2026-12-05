import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * Punto ölçeğinin adları tailwind-merge'e tanıtılıyor.
 *
 * `text-micro`, `text-body`, `text-display` gibi adlar Tailwind'in kendi
 * listesinde yok. tailwind-merge tanımadığı bir `text-*` sınıfını renk
 * sayıyor, dolayısıyla aynı `cn()` çağrısında sonradan gelen bir
 * `text-atlas-muted` punto sınıfını çakışma sanıp siliyordu — alt menü
 * etiketleri ve tema düğmeleri bu yüzden ölçeğin dışında, kökten miras
 * alınan 16 puntoda kalıyordu.
 *
 * Ölçek basamakları burada `font-size` grubuna yazılınca iki sınıf artık
 * çakışmıyor ve ikisi birden uygulanıyor.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "micro",
            "small",
            "body",
            "lead",
            "title",
            "section",
            "display",
          ],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
