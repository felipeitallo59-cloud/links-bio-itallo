# Links | Itallo Mota

Página de links da bio (estilo "linktree"), em Next.js, pensada primeiro para o celular e publicada na Vercel.

## Editar o conteúdo

Tudo fica em [`src/data/links.ts`](src/data/links.ts):

- `profile`: nome, temas, frase do banner, foto e URL do site.
- `hero`: botão e link do banner principal.
- `socials`: os cards das redes. A ordem da lista é a ordem na página.

A foto fica em `public/itallo.jpg` e o ícone da aba em `public/icon.png`.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Publicar

Importe o repositório na Vercel; ela reconhece o Next.js sozinha, sem configuração.
Depois do primeiro deploy, ajuste `profile.siteUrl` para o endereço final (usado na prévia de compartilhamento).
Para ver visitas e cliques, ative o **Analytics** no painel do projeto na Vercel.
