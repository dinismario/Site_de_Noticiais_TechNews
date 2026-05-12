/*import NewsGrid from "@/src/components/NewsGrid";*/
import NewsGrid from "../src/components/NewsGrid";
/*import { getTopHeadlines } from "@/src/services/newsApi";*/
import { getTopHeadlines } from "../src/services/newsApi";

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
