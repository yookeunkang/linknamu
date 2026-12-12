// 프로필과 링크 내용은 이 파일만 고치면 화면에 반영됩니다.

export type LinkItem = {
  /** 클릭 수 집계에 쓰는 고유 값. 한 번 정하면 바꾸지 마세요. */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 이미지 경로 (예: "/avatar.png"). 없으면 이름 첫 글자를 보여줍니다. */
  avatar?: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "이름",
  bio: "세계 최강 바이브코드",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com" },
    { id: "blog", title: "블로그", url: "https://example.com" },
    { id: "instagram", title: "Instagram", url: "https://instagram.com" },
  ],
};
