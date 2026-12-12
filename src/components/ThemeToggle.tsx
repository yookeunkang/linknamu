"use client";

import { useLayoutEffect } from "react";
import { THEME_STORAGE_KEY } from "@/lib/theme";

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export default function ThemeToggle() {
  // 개발 모드에서 React가 <html> 속성을 초기화하는 경우를 대비해 다시 적용합니다.
  useLayoutEffect(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_STORAGE_KEY, next);
  }

  // 아이콘은 CSS(dark: 클래스)로 바꿔서, 서버와 브라우저 화면이 어긋나지 않게 합니다.
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="밝은 화면 / 어두운 화면 전환"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-lg transition hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900"
    >
      <span className="dark:hidden" aria-hidden>
        🌙
      </span>
      <span className="hidden dark:inline" aria-hidden>
        ☀️
      </span>
    </button>
  );
}
