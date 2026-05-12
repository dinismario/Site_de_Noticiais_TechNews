
/*import { getTopHeadlines } from "@/src/services/newsApi";*/
/*import { getTopHeadlines } from "../app/src/services/newsApi";
import NewsGrid from "./src/components/NewsGrid";


export default async function HomePage() {
  const articles = await getTopHeadlines("technology");
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">Últimas em Tecnologia</h1>
      <NewsGrid articles={articles} />
    </section>
  );
}
*/

//import { getTopHeadlines } from "../../website/app/src/interfaces/news";
import { getTopHeadlines } from "../app/src/interfaces/news";
//import NewsCards from "@/components/NewsCards";
import NewsCards from "../app/src/components/NewsCard";

export default async function HomePage() {
  const data = await getTopHeadlines();

  console.log("API response:", data); // aparece no terminal do `npm run dev`

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8">Últimas em Tecnologia</h1>

        {data.error && (
          <p className="text-red-400 mb-4">API: {data.error}</p>
        )}

        <NewsCards articles={data.articles} />
      </section>
    </main>
  );
}
