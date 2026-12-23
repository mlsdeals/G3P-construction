// Published articles. Keep this list to genuinely useful, fully-written
// pieces. Do not add an entry here until the article is real.

export type Article = {
  slug: string;
  title: string;
  category: string;
  description: string;
  publishedAt: string;
};

export const articles: Article[] = [
  {
    slug: "how-to-choose-a-general-contractor-in-las-vegas",
    title: "How to Choose a General Contractor in Las Vegas",
    category: "Contractor Education",
    description:
      "Five checks to make before you sign: the license, the written scope, change orders, site supervision, and how to compare bids fairly.",
    publishedAt: "2026-10-01",
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug);
}
