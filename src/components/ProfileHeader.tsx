type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageUrl?: string;
};

export default function ProfileHeader({ name, bio, imageUrl }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 링 + 부드러운 이중 그림자로 살짝 떠 있는 입체감 */}
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_18px_40px_-12px_rgba(166,98,58,0.35),0_4px_12px_-4px_rgba(166,98,58,0.2)] ring-1 ring-white/80">
        <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-orange-100 sm:h-36 sm:w-36">
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imageUrl} alt={`${name} 프로필 사진`} className="h-full w-full object-cover" />
          ) : (
            <span className="text-4xl font-bold text-orange-400">{name.charAt(0)}</span>
          )}
        </div>
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-900">{name}</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-stone-500">{bio}</p>
    </header>
  );
}
