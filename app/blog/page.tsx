export default function BlogPage() {
  const posts = [
    { id: 1, title: "Introdução ao TypeScript", excerpt: "Por que TS dominou o front-end moderno." },
    { id: 2, title: "Server Components na prática", excerpt: "Como o Next.js 15 muda a forma de pensar UI." },
    { id: 3, title: "Tailwind CSS v4", excerpt: "Tudo o que mudou e por que importa." },
  ];
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">Blog T.I</h1>
      <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        {posts.map((p) => (
          <article key={p.id} className="rounded-xl bg-white p-8 shadow-md">
            <h2 className="text-xl font-semibold text-black">{p.title}</h2>
            <p className="mt-2 text-gray-500">{p.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
