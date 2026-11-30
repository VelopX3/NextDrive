import { NextResponse } from "next/server";
import { seedCars, seedBikes } from "@/lib/data";

export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json({ cars: seedCars, bikes: seedBikes });
}
