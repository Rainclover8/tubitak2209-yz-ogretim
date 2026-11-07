import { NextResponse } from "next/server";

/**
 * Göreli yönlendirme (Location: /yol). Mutlak URL üretmez; böylece site bir vekil (ör. Netlify)
 * arkasından açıldığında tarayıcı vercel.app adresine değil, kullanıcının girdiği adrese döner.
 */
export function relativeRedirect(path: string, status = 307) {
  return new NextResponse(null, { status, headers: { Location: path } });
}
