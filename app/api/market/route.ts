import { NextResponse } from "next/server";

export async function GET() {
  const data = [
    { date: "2020", close: 3200 },
    { date: "2021", close: 3750 },
    { date: "2022", close: 4760 },
    { date: "2023", close: 3900 },
    { date: "2024", close: 5200 },
    { date: "2025", close: 5900 },
  ];

  return NextResponse.json(data);
}