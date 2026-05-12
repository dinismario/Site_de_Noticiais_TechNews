/*mport type { NewsApiResponse, NewsArticle } from "@/src/interfaces/news";*/
import type { NewsApiResponse, NewsArticle } from "../interfaces/news";

const BASE_URL = "https://newsapi.org/v2";

// Gera id estável a partir da categoria + URL do artigo
function makeId(category: string, url: string): string {
  const raw = `${category}:${url}`;
  return Buffer.from(raw).toString("base64url").slice(0, 30);
}


async function request(path: string): Promise<NewsApiResponse> {
  const apiKey = process.env.NEWS_API_KEY;
  if (!apiKey) throw new Error("NEWS_API_KEY em falta no .env.local");

  const res = await fetch(`${BASE_URL}${path}`, {

    headers: { "X-Api-Key": apiKey },
    next: { revalidate: 300 }, // cache de 5 min
  });

  if (!res.ok) throw new Error(`NewsAPI ${res.status}`);
  return res.json();
}

export async function getTopHeadlines(category = "technology"): Promise<NewsArticle[]> {
  const data = await request(`/top-headlines?category=${category}&language=pt&pageSize=20`);
  return data.articles.map((a) => ({
    ...a,
    description: a.description ?? null,
    content: a.content ?? null,
    id: makeId(category, a.url),
  }));
}


export async function getNewsById(id: string): Promise<NewsArticle | null> {
  // Como `id` depende de (categoria + url), buscamos nas categorias suportadas.
  const categories = [
    "business",
    "entertainment",
    "general",
    "health",
    "science",
    "sports",
    "technology",
  ];

  return (
    (await Promise.all(categories.map((c) => getTopHeadlines(c))))
      .flat()
      .find((a) => a.id === id) ?? null
  );
}


