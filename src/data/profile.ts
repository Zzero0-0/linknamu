export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로 또는 외부 URL. 비워 두면 이름 첫 글자를 보여 줍니다. */
  imageUrl?: string;
  links: LinkItem[];
};

// TODO: 보여 주기용 더미 값입니다. 실제 내용으로 바꿔 주세요.
export const profile: Profile = {
  name: "테스트",
  bio: "세계 최강 바이브코더",
  imageUrl: "/profile-placeholder.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
    { id: "blog", title: "Blog", url: "https://blog.naver.com" },
  ],
};
