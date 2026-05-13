//import Link from "next/link";
/*import type { NewsArticle } from "@/src/interfaces/news";*/
//import type { NewsArticle } from "../interfaces/news";
/*import { formatDate } from "@/src/utils/formatDate";*/
//import { formatDate } from "../utils/formatDate";
//import type { Article } from "@/lib/news";
/*import type { Article } from "../interfaces/news";

export default function NewsCards({ articles }: { articles: Article[] }) {
  if (!articles.length) {
    return (
      <p className="text-center text-gray-400 py-16">
        Nenhuma notícia disponível.
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <a
          key={a.url}
          href={a.url}
          target="_blank"
          rel="noreferrer noopener"
          className="group rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-blue-500 transition-colors flex flex-col"
        >
          {a.urlToImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={a.urlToImage}
              alt={a.title}
              loading="lazy"
              className="w-full h-48 object-cover"
            />
          ) : (
            <div className="w-full h-48 bg-zinc-800" />
          )}
          <div className="p-4 flex-1 flex flex-col gap-2">
            <span className="text-xs uppercase text-blue-400">
              {a.source.name}
            </span>
            <h3 className="font-semibold text-white group-hover:text-blue-400 line-clamp-2">
              {a.title}
            </h3>
            {a.description && (
              <p className="text-sm text-gray-400 line-clamp-3">
                {a.description}
              </p>
            )}
            <time className="mt-auto text-xs text-gray-500">
              {new Date(a.publishedAt).toLocaleDateString("pt-PT")}
            </time>
          </div>
        </a>
      ))}
    </div>
  );
}
*/

//import type { Article } from "@/lib/news";
import type { Article } from "../interfaces/news";

export function NewsCards({ articles }: { articles: Article[] }) {
  if (!articles.length) {
    return (
      <p className="text-center text-gray-400 py-16">
        Nenhuma notícia disponível.
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <a
          key={a.url}
          href={a.url}
          target="_blank"
          rel="noreferrer noopener"
          className="group rounded-xl overflow-hidden bg-[#111a2e] border border-white/10 hover:border-cyan-400 transition-colors flex flex-col"
        >
          {a.urlToImage ? (
            <img src={a.urlToImage} alt={a.title} loading="lazy" className="w-full h-48 object-cover" />
          ) : (
            <div className="w-full h-48 bg-white/5" />
          )}
          <div className="p-4 flex-1 flex flex-col gap-2">
            <span className="text-xs uppercase text-cyan-400">{a.source.name}</span>
            <h3 className="font-semibold group-hover:text-cyan-400 line-clamp-2">{a.title}</h3>
            {a.description && <p className="text-sm text-gray-400 line-clamp-3">{a.description}</p>}
            <time className="mt-auto text-xs text-gray-500">
              {new Date(a.publishedAt).toLocaleDateString("pt-PT")}
            </time>
          </div>
        </a>
      ))}
    </div>
  );
}
















































































/*
export default function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <Link
      href={`/news/${article.id}`}
      className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="aspect-video overflow-hidden bg-slate-200">
        {article.urlToImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.urlToImage}
            alt={article.title}
            className="h-full w-full object-cover transition group-hover:scale-105"
          />  
        ) : (
          <div className="flex h-full items-center justify-center text-slate-400">Sem imagem</div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <time className="text-xs text-slate-500">{formatDate(article.publishedAt)}</time>
        <h3 className="line-clamp-2 font-semibold text-slate-900 group-hover:text-cyan-600">
          {article.title}
        </h3>
        <p className="line-clamp-3 text-sm text-slate-600">{article.description}</p>
      </div>
    </Link>
  );
}
*/