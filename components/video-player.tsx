"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { VideoOff } from "lucide-react";

export type VideoPlayerHandle = { replay: () => void };

function youtubeId(url: string) {
  const m = url.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return m?.[1] ?? null;
}

/**
 * Video oynatıcı. Önerilen: videoları public/videos/ klasörüne koyup "/videos/modul-1.mp4" şeklinde kullanmak
 * (tamamen lokal, KVKK uyumlu). YouTube bağlantıları da desteklenir; çerezsiz youtube-nocookie.com kullanılır.
 */
export const VideoPlayer = forwardRef<VideoPlayerHandle, { url: string | null; title: string }>(function VideoPlayer(
  { url, title },
  ref
) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);
  const ytId = url ? youtubeId(url) : null;

  // Sunucuda oluşturulan <video>, React olay dinleyicilerini bağlamadan önce hata verebilir
  // (ör. dosya yok → 404). Bu durumda onError hiç tetiklenmez; bağlandıktan sonra elle kontrol et.
  useEffect(() => {
    const v = videoRef.current;
    if (v && (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE)) setFailed(true);
  }, [url]);

  useImperativeHandle(ref, () => ({
    replay() {
      wrapperRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        void videoRef.current.play().catch(() => {});
      } else if (ytId) {
        setIframeKey((k) => k + 1); // autoplay=1 ile yeniden yükle
      }
    },
  }));

  if (!url || failed) {
    return (
      <div
        ref={wrapperRef}
        className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-100 p-6 text-center text-slate-500"
      >
        <VideoOff className="h-10 w-10" aria-hidden />
        <p className="font-semibold">Bu modülün videosu henüz eklenmedi.</p>
        {url && (
          <p className="text-xs">
            Beklenen dosya: <code className="rounded bg-white px-1">public{url}</code>
          </p>
        )}
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className="aspect-video w-full overflow-hidden rounded-xl bg-black shadow">
      {ytId ? (
        <iframe
          key={iframeKey}
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${ytId}?rel=0${iframeKey ? "&autoplay=1" : ""}`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <video
          ref={videoRef}
          className="h-full w-full"
          src={url}
          controls
          preload="metadata"
          playsInline
          onError={() => setFailed(true)}
        >
          Tarayıcınız video oynatmayı desteklemiyor.
        </video>
      )}
    </div>
  );
});
