import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative mx-auto flex w-full max-w-md flex-1 flex-col items-center gap-10 px-6 py-16">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <Profile name={profile.name} bio={profile.bio} avatar={profile.avatar} />

      <nav aria-label="링크 목록" className="flex w-full flex-col gap-4">
        {profile.links.map((link) => (
          <LinkCard key={link.id} id={link.id} title={link.title} url={link.url} />
        ))}
      </nav>
    </main>
  );
}
