import { NextResponse } from "next/server";

export const unauthorized = () => NextResponse.json({ error: "Bu işlem için yetkiniz yok." }, { status: 401 });
export const badRequest = (msg: string) => NextResponse.json({ error: msg }, { status: 400 });
export const forbidden = (msg: string) => NextResponse.json({ error: msg }, { status: 403 });
export const notFound = (msg = "Bulunamadı.") => NextResponse.json({ error: msg }, { status: 404 });

export async function readJson<T>(req: Request): Promise<T | null> {
  try {
    return (await req.json()) as T;
  } catch {
    return null;
  }
}
