/*import type { NewsArticle } from "@/src/interfaces/news";*/
import type { NewsArticle } from "../interfaces/news";
import NewsCard from "./NewsCard";

export default function NewsGrid({ articles }: { articles: NewsArticle[] }) {
  if (articles.length === 0) {
    return <p className="py-12 text-center text-slate-500">Nenhuma notícia disponível.</p>;
  }
  // grid auto-fit: o número de colunas adapta-se sozinho
  return (
    <div
      className="grid gap-6"
      style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
    >
      {articles.map((a) => <NewsCard key={a.id} article={a} />)}
    </div>
  );
}
  