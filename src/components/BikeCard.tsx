"use client";

import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { whatsappLink } from "@/lib/site";
import { sendGAEvent } from "@next/third-parties/google";

export interface BikeType {
  id: string;
  name: string;
  pricePerDay: number;
  image: string;
  type: string;
}

export default function BikeCard({ bike }: { bike: BikeType }) {
  return (
    <div className="bg-card rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex flex-col p-6">
      <h3 className="text-lg font-bold text-foreground leading-tight min-h-[2.75rem]">{bike.name}</h3>
      <div className="flex justify-between items-baseline mt-1">
        <p className="text-sm text-muted-foreground">{bike.type}</p>
        <p className="text-lg font-extrabold text-foreground">
          ₹{bike.pricePerDay.toLocaleString("en-IN")}
          <span className="text-xs font-semibold text-muted-foreground">/day</span>
        </p>
      </div>

      <div className="my-5 rounded-2xl overflow-hidden bg-zinc-100 aspect-[16/10]">
        <img src={bike.image} alt={`${bike.name} on rent in Guwahati`} loading="lazy" className="w-full h-full object-cover" />
      </div>

      <div className="mt-auto flex justify-center">
        <InteractiveHoverButton
          text="Book"
          onClick={() => {
            sendGAEvent("event", "book_click", { vehicle: bike.name, vehicle_type: "bike", value: bike.pricePerDay, currency: "INR" });
            window.open(whatsappLink(`Hi Axom Car Rental, I would like to book the ${bike.name}`), "_blank");
          }}
          className="w-48 bg-white border-zinc-200 py-3 shadow-md text-lg"
        />
      </div>
    </div>
  );
}
