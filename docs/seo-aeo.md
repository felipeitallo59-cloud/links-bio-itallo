# SEO e AEO: o que foi feito e o que falta

Baseado nos manuais `ESPECIALISTA-EM-SEO.md` e `ESPECIALISTA-EM-AEO.md`. Domínio: `itallomota.com.br`, página canônica `https://itallomota.com.br/bio`.

## Implementado (validado por teste de execução: build, lint e `curl` no HTML cru)
- Título com o nome primeiro, description de ~150 caracteres, canonical absoluto, robots/googlebot (`max-image-preview:large`).
- Open Graph e Twitter com URL e imagem absolutas, `og:url`, `og:site_name`, `og:locale`.
- JSON-LD (`Person`, `WebSite`, `ProfilePage` ligados por `@id`) com `sameAs` dos 6 perfis oficiais. Só fatos que estão na página.
- Seção visível "Sobre Itallo Mota" em HTML (resposta direta, lida por buscadores e IAs sem JavaScript).
- `robots.txt` (libera `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`) e `sitemap.xml`. Ficam em `/bio/...` e a raiz redireciona (307) `/robots.txt` e `/sitemap.xml` para lá.
- Intocado: `TrackedLink`, Vercel Analytics, banners e cards.

## Depende de você (não dá para resolver só com código)
1. **Search Console**: verificar `itallomota.com.br` (propriedade de domínio), enviar `https://itallomota.com.br/sitemap.xml` e pedir indexação de `/bio`. É o passo que mais acelera aparecer na busca pelo nome.
2. **Bing Webmaster Tools**: mesmo processo (alimenta o Copilot).
3. **Fatos para a entidade** (hoje não estão no código, então não foram escritos): cargo/atuação, cidade, bio de 2 ou 3 frases, empresas. Com isso entram `jobTitle`, `worksFor` e `address` no `Person` e o texto "Sobre" fica mais forte.
4. **Treino de IA**: `GPTBot`, `ClaudeBot`, `Google-Extended` etc. não foram bloqueados nem citados (decisão de negócio). Bloquear treino não tira você da busca com IA.
5. **Fora do site** (o que mais pesa para "ser referência"): bio igual nos 6 perfis, link para `itallomota.com.br/bio` em todos, Google Business Profile se houver negócio físico, menções e entrevistas reais.

## Proposto, não feito
- Tornar o redirect `/` → `/bio` permanente (308) quando for definitivo.
- Conteúdo próprio (blog/artigos com autoria) sobre negócios, hábitos, finanças e fé. É o que cria mais perguntas que a página pode responder.
- `llms.txt`: hipótese não comprovada, sem prioridade.
- Rodada mensal de perguntas nas IAs ("Quem é Itallo Mota?") para medir menção e citação.

Ninguém controla a posição no Google nem a citação em IA: o que se entrega é base técnica, fatos consistentes e medição.
