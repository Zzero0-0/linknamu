import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

// wireframe.png 레이아웃: 상단 원형 프로필 사진 → 이름 → 한 줄 소개 → 세로 링크 카드
export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-7 pt-20 pb-10 sm:px-8 sm:pt-24">
      <ProfileHeader name={profile.name} bio={profile.bio} imageUrl={profile.imageUrl} />

      <nav aria-label="링크 목록" className="mt-12 w-full">
        <ul className="flex flex-col gap-4">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard id={link.id} title={link.title} url={link.url} />
            </li>
          ))}
        </ul>
      </nav>

      <footer className="mt-auto pt-16 text-xs tracking-wide text-stone-400">🌳 링크나무</footer>
    </main>
  );
}
