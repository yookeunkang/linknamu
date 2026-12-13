import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative mx-auto flex w-full max-w-md flex-1 flex-col items-center gap-12 px-7 pt-24 pb-16 sm:px-8 sm:pt-28">
      <div className="absolute right-5 top-5 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>

      <Profile name={profile.name} bio={profile.bio} avatar={profile.avatar} />

      <LinkList links={profile.links} />
    </main>
  );
}
