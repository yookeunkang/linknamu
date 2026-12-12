import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  avatar?: string;
};

export default function Profile({ name, bio, avatar }: ProfileProps) {
  return (
    <section className="flex flex-col items-center gap-4 text-center">
      {avatar ? (
        <Image
          src={avatar}
          alt={`${name} 프로필 사진`}
          width={112}
          height={112}
          priority
          className="h-28 w-28 rounded-full object-cover"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-28 w-28 items-center justify-center rounded-full bg-zinc-200 text-4xl font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
        >
          {name.charAt(0)}
        </div>
      )}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">{name}</h1>
        <p className="text-zinc-600 dark:text-zinc-400">{bio}</p>
      </div>
    </section>
  );
}
