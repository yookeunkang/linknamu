import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  avatar?: string;
};

// 사진 둘레의 반투명 테두리 + 아래로 떨어지는 부드러운 그림자로 살짝 떠 있는 느낌을 줍니다.
const avatarFrame =
  "h-28 w-28 rounded-full ring-4 ring-white/70 shadow-[0_18px_40px_-14px_rgba(160,80,30,0.45),inset_0_1px_0_rgba(255,255,255,0.6)] dark:ring-white/10 dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)]";

export default function Profile({ name, bio, avatar }: ProfileProps) {
  return (
    <section className="flex flex-col items-center gap-6 text-center">
      {avatar ? (
        <Image
          src={avatar}
          alt={`${name} 프로필 사진`}
          width={112}
          height={112}
          priority
          // 외부 이미지(placehold.co는 SVG 반환)는 최적화 없이 그대로 사용
          unoptimized={avatar.startsWith("http")}
          className={`${avatarFrame} object-cover`}
        />
      ) : (
        <div
          aria-hidden
          className={`${avatarFrame} flex items-center justify-center bg-gradient-to-br from-orange-200 to-rose-200 text-4xl font-semibold text-stone-700 dark:from-stone-700 dark:to-stone-800 dark:text-stone-200`}
        >
          {name.charAt(0)}
        </div>
      )}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">{name}</h1>
        <p className="max-w-xs text-[15px] leading-relaxed text-stone-600 dark:text-stone-400">
          {bio}
        </p>
      </div>
    </section>
  );
}
