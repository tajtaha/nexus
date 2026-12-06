import type { DiscoverArticle, DiscoverCategory } from "@/data/discover";

export const WORDS_PER_MINUTE = 200;

export function articlePlainText(article: DiscoverArticle): string {
  const bodyText = article.body
    .map((block) => {
      if (block.type === "list") return block.items.join(" ");
      return block.text;
    })
    .join(" ");

  return [article.title, article.standfirst, bodyText].join(" ");
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

/**
 * A deliberately simple reading-time estimate. It is based on 200 words per
 * minute, which is a common rule of thumb for general-audience prose.
 */
export function estimateReadingMinutes(article: DiscoverArticle): number {
  return Math.max(1, Math.ceil(countWords(articlePlainText(article)) / WORDS_PER_MINUTE));
}

export function matchesArticleQuery(
  article: DiscoverArticle,
  query: string,
  category: DiscoverCategory | "all",
): boolean {
  if (category !== "all" && article.category !== category) return false;

  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  const haystack = [
    article.title,
    article.standfirst,
    article.byline,
    article.category,
    articlePlainText(article),
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(normalized);
}

export function filterArticles(
  articles: DiscoverArticle[],
  query: string,
  category: DiscoverCategory | "all",
): DiscoverArticle[] {
  return articles.filter((article) =>
    matchesArticleQuery(article, query, category),
  );
}

export function formatArticleDate(isoDate: string, lang: "en" | "fa"): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;

  return new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}
