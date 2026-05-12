/*import { getNewsById } from "@/src/services/newsApi";*/
import { getNewsById } from "../../src/services/newsApi";
/*import { formatDate } from "@/src/utils/formatDate";*/
import { formatDate } from "../../src/utils/formatDate";
import { notFound } from "next/navigation";

export default async function NewsDetail({
  params,
}: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await getNewsById(id);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl">
      <time className="text-sm text-slate-500">{formatDate(article.publishedAt)}</time>
      <h1 className="mt-2 text-4xl font-bold">{article.title}</h1>
      <p className="mt-2 text-sm text-slate-600">
        Por {article.author ?? "Desconhecido"} · {article.source.name}
      </p>
      {article.urlToImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={article.urlToImage} alt={article.title} className="mt-6 w-full rounded-xl" />
      )}
      <p className="mt-6 text-lg leading-relaxed">{article.description}</p>
      <p className="mt-4 leading-relaxed">{article.content}</p>
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-block rounded-lg bg-cyan-600 px-5 py-2 text-white hover:bg-cyan-700"
      >
        Ler artigo completo →
      </a>
    </article>
  );
}
