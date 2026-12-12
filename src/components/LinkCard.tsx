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
      className="block w-full rounded-xl border border-zinc-300 bg-white px-5 py-4 text-center font-medium transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900"
    >
      {title}
    </a>
  );
}
