import type { Metadata, Viewport } from "next";
// Yazı tipi npm paketinden yerel olarak sunulur — Google Fonts'a istek yapılmaz.
import "@fontsource-variable/nunito";
import "./globals.css";

export const metadata: Metadata = {
  title: "YZ Destekli Uyarlanabilir Öğretim | Hendek MYO",
  description: "Hendek MYO öğrencileri için dijital ve yapay zekâ okuryazarlığı uyarlanabilir öğretim sistemi.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1e40af" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="font-sans">{children}</body>
    </html>
  );
}
