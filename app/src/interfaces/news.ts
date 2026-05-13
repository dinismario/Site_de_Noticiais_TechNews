/*export type Article = {
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  source: { name: string };
  publishedAt: string;
};

export type NewsResponse = {
  articles: Article[];
  error?: string;
};

export async function getTopHeadlines(): Promise<NewsResponse> {
  const apiKey = process.env.NEWS_API_KEY;
  if (!apiKey) {
    return { articles: [], error: "NEWS_API_KEY não configurada" };
  }

  try {
    // 1ª tentativa: top-headlines de tecnologia em PT
    const url = `https://newsapi.org/v2/top-headlines?category=technology&language=pt&pageSize=12`;
    const res = await fetch(url, {
      headers: { "X-Api-Key": apiKey, "User-Agent": "TechNews/1.0" },
      next: { revalidate: 300 }, // cache de 5 min
    });

    if (!res.ok) {
      const text = await res.text();
      return { articles: [], error: `NewsAPI ${res.status}: ${text}` };
    }

    const data = (await res.json()) as { articles?: Article[] };
    let articles = data.articles ?? [];

    // Fallback: se vier vazio (PT tem pouca cobertura na NewsAPI),
    // procura por "tecnologia" no endpoint /everything
    if (articles.length === 0) {
      const fb = await fetch(
        `https://newsapi.org/v2/everything?q=tecnologia&language=pt&sortBy=publishedAt&pageSize=12`,
        {
          headers: { "X-Api-Key": apiKey, "User-Agent": "TechNews/1.0" },
          next: { revalidate: 300 },
        },
      );
      if (fb.ok) {
        const fbData = (await fb.json()) as { articles?: Article[] };
        articles = fbData.articles ?? [];
      }
    }

    return { articles };
  } catch (e) {
    return { articles: [], error: (e as Error).message };
  }
}
*/


export type Article = {
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  source: { name: string };
  publishedAt: string;
};

export type Category = "technology" | "business" | "science" | "health";

const CATEGORY_QUERY: Record<Category, string> = {
  technology: "tecnologia",
  business: "negócios",
  science: "ciência",
  health: "saúde",
};

export async function getTopHeadlines(
  category: Category = "technology",
): Promise<{ articles: Article[]; error?: string }> {
  const apiKey = process.env.NEWS_API_KEY;
  if (!apiKey) return { articles: [], error: "NEWS_API_KEY não configurada" };

  const headers = { "X-Api-Key": apiKey, "User-Agent": "TechNews/1.0" };

  try {
    // 1ª tentativa: top-headlines em pt + categoria
    const res = await fetch(
      `https://newsapi.org/v2/top-headlines?category=${category}&language=pt&pageSize=12`,
      { headers, cache: "no-store" },
    );

    if (!res.ok) {
      const text = await res.text();
      return { articles: [], error: `NewsAPI ${res.status}: ${text}` };
    }

    let articles = ((await res.json()) as { articles?: Article[] }).articles ?? [];

    // 2ª tentativa (fallback): everything em pt usando o termo da categoria
    if (articles.length === 0) {
      const q = encodeURIComponent(CATEGORY_QUERY[category]);
      const fb = await fetch(
        `https://newsapi.org/v2/everything?q=${q}&language=pt&sortBy=publishedAt&pageSize=12`,
        { headers, cache: "no-store" },
      );
      if (fb.ok) {
        articles = ((await fb.json()) as { articles?: Article[] }).articles ?? [];
      }
    }

    // 3ª tentativa: top-headlines em inglês (último recurso, garante conteúdo)
    if (articles.length === 0) {
      const en = await fetch(
        `https://newsapi.org/v2/top-headlines?category=${category}&language=en&pageSize=12`,
        { headers, cache: "no-store" },
      );
      if (en.ok) {
        articles = ((await en.json()) as { articles?: Article[] }).articles ?? [];
      }
    }

    return { articles };
  } catch (e) {
    return { articles: [], error: (e as Error).message };
  }
}















/*export interface NewsArticle {
  id: string;              // gerado por nós (NewsAPI não devolve id)
  title: string;
  description: string | null;
  content: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  source: { id: string | null; name: string };
  author: string | null;
}

export interface NewsApiResponse {
  status: string;
  totalResults: number;
  articles: Omit<NewsArticle, "id">[];
}
*/