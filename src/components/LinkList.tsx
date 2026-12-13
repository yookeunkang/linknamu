"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type LinkListProps = {
  links: LinkItem[];
};

export default function LinkList({ links }: LinkListProps) {
  // 데이터를 받기 전에는 모두 0회로 보여 줍니다.
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/click", { cache: "no-store", signal: controller.signal })
      .then((res) => res.json())
      .then((data: { counts?: Record<string, number> }) => {
        if (data.counts) setCounts(data.counts);
      })
      .catch(() => {
        // 실패하면 0회 표시를 그대로 둡니다.
      });
    return () => controller.abort();
  }, []);

  // 클릭하면 서버 저장과 별개로 화면의 숫자도 바로 1 올립니다.
  function handleClick(id: string) {
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }

  return (
    <nav aria-label="링크 목록" className="flex w-full flex-col gap-4">
      {links.map((link) => (
        <LinkCard
          key={link.id}
          id={link.id}
          title={link.title}
          url={link.url}
          count={counts[link.id] ?? 0}
          onClick={handleClick}
        />
      ))}
    </nav>
  );
}
