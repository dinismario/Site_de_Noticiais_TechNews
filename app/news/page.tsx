/*import NewsGrid from "@/src/components/NewsGrid";*/
//import NewsGrid from "../src/components/NewsGrid";
/*import { getTopHeadlines } from "@/src/services/newsApi";*/
/*import { getTopHeadlines } from "../src/services/newsApi";

export default async function NewsPage({
  searchParams,
}: { searchParams: Promise<{ cat?: string }> }) {
  const { cat } = await searchParams;
  const articles = await getTopHeadlines(cat ?? "tecnologia");
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold capitalize">{cat ?? "Tecnologia"}</h1>
      <NewsGrid articles={articles} />
    </section>
  );
}
*/

//import { getTopHeadlines, type Category } from "@/lib/news";
import { NewsCards } from "../src/components/NewsCard";
import { getTopHeadlines, type Category } from "../src/interfaces/news";
//import { NewsCards } from "@/components/NewsCards";


const VALID: Category[] = ["technology", "business", "science", "health"];
const TITLES: Record<Category, string> = {
  technology: "Tecnologia",
  business: "Negócios",
  science: "Ciência",
  health: "Saúde",
};

export const dynamic = "force-dynamic"; // garante SSR a cada request

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const category: Category = (VALID as string[]).includes(cat ?? "")
    ? (cat as Category)
    : "technology";

  const data = await getTopHeadlines(category);

  console.log(`API response (${category}):`, {
    count: data.articles.length,
    error: data.error,
  });

  return (
    <main className="min-h-screen bg-[#0b1220] text-white">
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8">{TITLES[category]}</h1>

        {data.error && (
          <p className="text-red-400 mb-4">API: {data.error}</p>
        )}

        <NewsCards articles={data.articles} />
      </section>
    </main>
  );
}
