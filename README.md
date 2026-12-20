# Portfólio — Rafael Luz Araújo (protótipo)

Next.js + Tailwind CSS + Framer Motion.

## Rodar localmente

Requisitos: Node.js 20.9 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Onde editar

| O quê | Arquivo |
|---|---|
| Projetos (textos, cores, imagens, links, categorias) | `src/data/projects.json` |
| Perfis da roda da hero, stack, experiência, formação, publicações | `src/data/profile.ts` |
| Prints dos projetos | `public/projetos/<id-do-projeto>/` |
| Fotos dos perfis (círculo grande e recorte do rosto) | `public/perfis/` |
| Currículos em PDF (botão "CV" da hero) | `public/cv/` |

### Adicionar um projeto
Copie um bloco em `projects.json`, troque o `id`, coloque os prints em `public/projetos/<id>/`
e liste em `images`. Use `"scroll": true` para prints de página inteira (rolam ao passar o mouse).
Categorias válidas: `web`, `mobile`, `dados`, `visao` (um projeto pode ter mais de uma).

## Seções
- **Hero**: roda de perfis (Professor, Back-end, Front-end, Dados, Visão Computacional) que troca título, cores, textos, tecnologias, números e CV.
- **Projetos**: tela dividida com pilha de cartas flutuantes (arraste, setas do teclado ou clique) e preview em mockup de navegador.
- **Tech Stack**: fundo pontilhado que acende com o mouse e cards com borda iluminada.
- **Trajetória**, **Pesquisa** e **Contato**.
