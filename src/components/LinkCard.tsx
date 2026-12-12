"use client";

type LinkCardProps = {
  id: string;
  title: string;
  url: string;
};

export default function LinkCard({ id, title, url }: LinkCardProps) {
  function recordClick() {
    // sendBeacon은 페이지를 떠나는 중에도 요청을 끝까지 보내줍니다.
    navigator.sendBeacon("/api/click", JSON.stringify({ id }));
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      className="block w-full rounded-2xl border border-white/60 bg-white/45 px-6 py-[18px] text-center text-[15px] font-semibold shadow-[0_8px_24px_-12px_rgba(140,70,30,0.25)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_12px_28px_-12px_rgba(140,70,30,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)] dark:hover:bg-white/10"
    >
      {title}
    </a>
  );
}
