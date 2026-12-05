type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageUrl?: string;
};

export default function ProfileHeader({ name, bio, imageUrl }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="flex h-44 w-44 items-center justify-center overflow-hidden rounded-full border-2 border-gray-900 bg-emerald-200 sm:h-52 sm:w-52">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageUrl} alt={`${name} 프로필 사진`} className="h-full w-full object-cover" />
        ) : (
          <span className="text-4xl font-bold text-emerald-700">{name.charAt(0)}</span>
        )}
      </div>
      <h1 className="mt-6 text-xl font-bold sm:text-2xl">{name}</h1>
      <p className="mt-1 text-sm text-gray-600 sm:text-base">{bio}</p>
    </header>
  );
}
