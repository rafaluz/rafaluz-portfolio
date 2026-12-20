<div align="center">

# Rafael Luz Araújo · Portfólio

**Professor, pesquisador e desenvolvedor full stack.**
Site pessoal com projetos, pesquisa e trajetória, em português e inglês.

[**Ver o site**](#) · [English](#english) · [GitHub](https://github.com/rafaluz)

![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-15-e535ab?logo=framer&logoColor=white)

<!-- Quando o site estiver no ar, troque o (#) de "Ver o site" acima pelo endereço. -->

![Página inicial do portfólio](docs/screenshots/hero.jpg)

</div>

## Sobre

Este é o meu portfólio: um site de uma página só que reúne os sistemas que desenvolvi, minhas pesquisas em visão computacional e IA, e minha trajetória como professor do IFPI e doutorando na UFMA.

O site é bilíngue. Ele abre no idioma do navegador do visitante, tem um botão PT/EN no menu e lembra a escolha. Para mandar o link direto em inglês, use `?lang=en` no fim do endereço.

## Destaques

- **Roda de perfis na abertura.** Cinco perfis (Professor, Back-end, Front-end, Dados e Visão Computacional) trocam título, texto, cores, tecnologias e números. A roda gira sozinha e também pode ser escolhida pelos ícones.
- **Projetos em tela dividida.** Uma pilha de cartas que dá para arrastar, navegar pelas setas do teclado ou clicar, com a prévia em uma moldura de navegador ou de celular. Prints de página inteira rolam sozinhos ao passar o mouse.
- **23 projetos** em três categorias (Sistemas Web, Apps Mobile, Dados e Visão Computacional), com papel, resultado, links e tecnologias de cada um.
- **Trajetória e pesquisa.** Experiência, formação e publicações, com contagem de citações do Google Scholar.
- **Português e inglês** sem bibliotecas extras e sem rotas duplicadas.
- **Responsivo**, testado em telas de celular a partir de 390 px.

<table>
  <tr>
    <td width="68%"><img src="docs/screenshots/projetos.jpg" alt="Seção de projetos" /></td>
    <td width="32%"><img src="docs/screenshots/mobile.jpg" alt="Versão para celular" /></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/stack.jpg" alt="Seção de tecnologias" /></td>
  </tr>
</table>

## Tecnologias

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) e React 19 |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS 4 |
| Animações | Framer Motion |
| Ícones | Lucide |
| Qualidade | ESLint |

## Rodar localmente

Requisitos: Node.js 20.9 ou mais novo.

```bash
npm install
npm run dev      # http://localhost:3000
```

Outros comandos:

```bash
npm run build    # gera a versão de produção
npm run start    # serve a versão de produção
npm run lint     # verifica o código
```

## Estrutura

```
src/
├── app/            layout, página e estilos globais
├── components/     seções do site (Hero, Projects, Journey, Research...)
├── data/
│   ├── projects.json   projetos (textos, imagens, links, categorias)
│   └── profile.ts      perfis da roda, stack, experiência, formação, publicações
└── i18n/
    ├── lang.tsx        idioma atual e botão PT/EN
    ├── ui.ts           textos fixos da interface nos dois idiomas
    ├── en.ts           traduções em inglês dos dados
    └── content.ts      junta os dados com a tradução do idioma escolhido
public/
├── projetos/<id>/  prints de cada projeto
├── perfis/         fotos da roda de perfis
└── cv/             currículo em PDF
```

## Como editar

| O quê | Onde |
|---|---|
| Projetos | `src/data/projects.json` |
| Perfis, stack, experiência, formação e publicações | `src/data/profile.ts` |
| Textos em inglês | `src/i18n/en.ts` (dados) e `src/i18n/ui.ts` (interface) |
| Prints dos projetos | `public/projetos/<id-do-projeto>/` |
| Fotos dos perfis | `public/perfis/` |
| Currículo | `public/cv/rafael-luz-curriculo.pdf` |

### Adicionar um projeto

1. Copie um bloco de `projects` em `src/data/projects.json` e troque o `id`.
2. Coloque os prints em `public/projetos/<id>/` e liste cada um em `images`.
3. Use as categorias `web`, `mobile` ou `dados-visao` (um projeto pode ter mais de uma).
4. Adicione a tradução em `projectsEn`, no arquivo `src/i18n/en.ts`, usando o mesmo `id`. Sem ela, o projeto aparece em português na versão em inglês.

Opções úteis em cada imagem de `images`:

| Campo | Efeito |
|---|---|
| `"scroll": true` | print de página inteira, que rola ao passar o mouse |
| `"fit": "phone"` | mostra em moldura de celular |
| `"fit": "wide"` ou `"contain"` | mostra a imagem inteira, sem cortar |

Outros campos do projeto: `liveUrl` e `repoUrl` viram botões, `extraLinks` aceita mais links, `org` mostra uma etiqueta (por exemplo, `UFPI` ou `IFPI`) e `role`, `result` e `note` aparecem nos detalhes.

---

<a id="english"></a>

## English

Personal portfolio of **Rafael Luz Araújo**: computing professor at IFPI, PhD candidate in Computer Science at UFMA and full stack developer. It brings together web and mobile systems, research in computer vision and AI, and academic background.

The site is bilingual (Portuguese and English). It follows the visitor's browser language, has a PT/EN switch in the menu and remembers the choice. Add `?lang=en` to the URL to open it in English.

**Built with** Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Framer Motion.

```bash
npm install
npm run dev      # http://localhost:3000
```

Project content lives in `src/data/` and English translations in `src/i18n/en.ts`.

---

<div align="center">

O código pode servir de referência. Fotos, textos e currículo são pessoais e não devem ser reutilizados.

</div>
