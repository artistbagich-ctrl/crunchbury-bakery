import { Truck } from "lucide-react";

import {
  amountToFreeShipping,
  FREE_SHIPPING_ABOVE,
  qualifiesForFreeShipping,
} from "@/lib/cart-math";
import { formatINR } from "@/lib/format";

export function FreeShippingNote({ subtotal }: { subtotal: number }) {
  const remaining = amountToFreeShipping(subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_ABOVE) * 100);
  const unlocked = qualifiesForFreeShipping(subtotal);

  return (
    <div className="rounded-2xl bg-peach/60 p-4" role="status">
      <p className="flex items-center gap-2 text-sm font-bold">
        <Truck className="size-4 shrink-0 text-pistachio" />
        {unlocked
          ? "You’ve unlocked free shipping!"
          : subtotal === 0
            ? `Free shipping on orders above ${formatINR(FREE_SHIPPING_ABOVE)}`
            : remaining > 0
              ? `Add ${formatINR(remaining)} more to unlock free shipping`
              : "Add one more treat to unlock free shipping"}
      </p>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-card" aria-hidden>
        <div
          className="h-full rounded-full bg-pistachio transition-[width] duration-500"
          style={{ width: `${unlocked ? 100 : progress}%` }}
        />
      </div>
    </div>
  );
}
