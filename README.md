<p align="center">
  <img src="public/images/preview.png" alt="Preview of the Michael Jackson: The Boy Behind the Spotlight digital exhibition" width="100%" />
</p>

<h1 align="center">MICHAEL JACKSON<br /><em>The Boy Behind the Spotlight</em></h1>

<p align="center">
  An immersive digital exhibition celebrating the artistry, humanity, and legacy of Michael Jackson.
</p>

<p align="center">
  <strong>A cinematic tribute told in six chapters — from Gary, Indiana, to a global stage.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-149eca?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss" alt="Tailwind CSS 4" />
</p>

---

## The exhibition

This is a one-page, editorial-style tribute that pairs archival imagery and reflective storytelling with a dark, gallery-inspired visual design. Move through the chapters at your own pace and explore the person behind the performances.

### Chapters

| No. | Chapter |
|---:|---|
| 00 | Prologue |
| 01 | Origins |
| 02 | The Ascent |
| 03 | The Healer |
| 04 | Unbroken |
| 05 | Epilogue |

### Highlights

- **A chapter-based journey** with an interactive exhibition rail and keyboard shortcuts (`0`–`5`).
- **Cinematic motion** with GSAP animations, a custom cursor, film grain, a preloader, and scroll progress.
- **Smooth scrolling** powered by Lenis, with reduced-motion preferences respected.
- **Optional ambient audio** with an interactive soundscape control.
- **Editorial typography and archival imagery** styled with a restrained, dark palette and gold accents.

## Built with

- [Next.js 16](https://nextjs.org/) and [React 19](https://react.dev/) — application framework and UI
- [TypeScript](https://www.typescriptlang.org/) — typed application code
- [Tailwind CSS 4](https://tailwindcss.com/) — utility-first styling
- [GSAP](https://gsap.com/) and [@gsap/react](https://www.npmjs.com/package/@gsap/react) — animation and scroll effects
- [Lenis](https://lenis.darkroom.engineering/) — smooth scrolling
- `next/font` — Cormorant Garamond, Inter, and JetBrains Mono

## Run locally

### Requirements

- Node.js
- npm

### Install and start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the exhibition.

### Available commands

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## Optional soundtrack

The soundscape control expects an audio file at `public/audio/human-nature-outro.mp3`. Add an audio file you have the rights to use at that path to enable playback; the exhibition works without it.

## Project structure

```text
public/
  audio/                  Optional soundtrack
  images/                 Exhibition photography and preview image
src/
  app/                    App Router page, metadata, and global styles
  components/
    providers/            Smooth-scroll provider
    sections/             Exhibition chapters
    ui/                   Interactive exhibition controls
  data/                   Chapter and milestone content
  lib/                    Animation setup
```

## License

No license is currently specified. Please contact the project owner before reusing this project or its assets.
