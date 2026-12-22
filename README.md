# Brasil & Bello Advocacia: proposta de site

Next.js, Tailwind CSS, shadcn/ui e ícones Tabler.

    npm install
    npm run dev

- Textos, contatos, serviços e fotos: `src/lib/site.ts`
- Cores e tipografia: `src/app/globals.css`
- Seções: `src/components/site`

## Antes de publicar a versão oficial

- Confirmar com o escritório os textos de defesa médica e as respostas das dúvidas.
- Atualizar nota e número de avaliações do Google em `src/lib/site.ts` e validar a seção com as regras da OAB.
- Copiar as fotos para `public/` (hoje são carregadas do site atual do escritório).
- Remover `robots: { index: false }` em `src/app/layout.tsx`.
