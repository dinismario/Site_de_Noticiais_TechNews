/*export default function BlogPage() {
  const posts = [
    { id: 1, title: "Introdução ao TypeScript", excerpt: "Por que TS dominou o front-end moderno." },
    { id: 2, title: "Server Components na prática", excerpt: "Como o Next.js 15 muda a forma de pensar UI." },
    { id: 3, title: "Tailwind CSS v4", excerpt: "Tudo o que mudou e por que importa." },
  ];
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">Blog T.I</h1>
      <div className="grid gap-8" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        {posts.map((p) => (
          <article key={p.id} className="rounded-xl bg-white p-8 shadow-md">
            <h2 className="text-xl font-semibold text-black">{p.title}</h2>
            <p className="mt-2 text-gray-500">{p.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}*/

import Image from "next/image";
import Link from "next/link";

type Post = {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
};

const posts: Post[] = [
  {
    id: 1,
    title: "Introdução ao TypeScript",
    excerpt: "Por que TS dominou o front-end moderno e como começar hoje no teu projeto.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    category: "TypeScript",
    readTime: "5 min",
    date: "28 Ago 2023",
    author: "CFBCursos",
  },
  {
    id: 2,
    title: "Server Components na prática",
    excerpt: "Como o Next.js 15 muda a forma de pensar UI e renderização no servidor.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    category: "Next.js",
    readTime: "8 min",
    date: "08 Mai 2026",
    author: "Ana Costa",
  },
  {
    id: 3,
    title: "Tailwind CSS v4",
    excerpt: "Tudo o que mudou na nova versão e por que importa para o teu workflow.",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80",
    category: "CSS",
    readTime: "6 min",
    date: "03 Mai 2026",
    author: "Pedro Santos",
  },
   {
    id: 4,
    title: "Tailwind CSS v4",
    excerpt: "Tudo o que mudou na nova versão e por que importa para o teu workflow.",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80",
    category: "CSS",
    readTime: "9 min",
    date: "05 Mar 2026",
    author: "Dinis Mário",
  },

   {
    id: 5,
    title: "Introdução ao Phyton",
    excerpt: "Por que TS dominou o front-end moderno e como começar hoje no teu projeto.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    category: "Phyton",
    readTime: "5 min",
    date: "04 Set 2024",
    author: "Gustavo Guanabara",
  },
  {
    id: 6,
    title: "HTML5, CSS3 e TAILWIND v4",
    excerpt: "Tudo o que mudou na nova versão e por que importa para o teu workflow.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    category: "Html, Css e Tailwind",
    readTime: "6 min",
    date: "30 Fev 2024",
    author: "Gustavo Guanabara",
  },
];

export default function BlogPage() {
  return (
    <section className="min-h-screen bg-[#0b1220] px-6 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12">
          <span className="text-sm uppercase tracking-widest text-blue-400">
            Artigos
          </span>
          <h1 className="mt-2 text-4xl font-bold md:text-5xl">Blog T.I</h1>
          <p className="mt-3 max-w-2xl text-gray-400">
            Artigos, tutoriais e novidades sobre desenvolvimento, frameworks e tecnologia.
          </p>
        </header>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link
              key={p.id}
              href={`/blog4/${p.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-blue-500/90 px-3 py-1 text-xs font-semibold">
                  {p.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{p.date}</span>
                  <span>•</span>
                  <span>{p.readTime} de leitura</span>
                </div>

                <h2 className="text-xl font-semibold text-white transition-colors group-hover:text-blue-400">
                  {p.title}
                </h2>

                <p className="text-sm text-gray-400 line-clamp-3">{p.excerpt}</p>

                <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-sm text-gray-300">{p.author}</span>
                  <span className="text-sm font-medium text-blue-400 transition-transform group-hover:translate-x-1">
                    Ler →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

