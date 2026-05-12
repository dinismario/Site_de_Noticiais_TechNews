# TODO - NewsAPI (Next.js)

- [ ] Ajustar `newsApi.ts` para que o detalhe `/news/[id]` seja consistente com a categoria da listagem.
  - Implementar `id` incluindo categoria (ex: `${category}:${hash(url)}`) e ajustar `getNewsById` para buscar na categoria correta.
  - (Opcional) tratar `publishedAt` ausente e outros nulls.
- [ ] Garantir que existe `.env.local` com `NEWS_API_KEY` e documentar o formato.
- [ ] Rodar `npm run dev` e validar:
  - Lista na Home e em `/news?cat=...`
  - Clique em cards redireciona para detalhes corretamente.
- [ ] Ajustar fallback no UI se `description`/`content` vierem nulos (se necessário).
