<a href="https://portfolio-hamdan-ishfaq.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/home-dark.png">
    <img src=".github/images/home-light.png" alt="The portfolio home page: the name Muhammad Hamdan Ishfaq on green above 1,000 small squares, 165 of them orange" width="100%">
  </picture>
</a>

# Portfolio

The personal site of Muhammad Hamdan Ishfaq, data and AI engineer. In English and German, light and dark.

**[portfolio-hamdan-ishfaq.vercel.app](https://portfolio-hamdan-ishfaq.vercel.app)**

## The idea

A recruiter should get the point in one screen and find proof in one click. The home page stays short: five roles, three projects, one paragraph. Everything else is behind them, in case studies that also state what didn't work.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/images/work-dark.png">
  <img src=".github/images/work-light.png" alt="The experience section, with each role beside the months it covers" width="100%">
</picture>

## Details worth opening

- **The squares are a real result.** Each one is a clause check JurisGuard made on a real contract: 835 right, 165 wrong. A switch shows the same task done with a single AI call.
- **Roles sit on one time scale.** The chart is drawn from the start and end dates, so it stays correct when a role is added.
- **Projects open in place.** A project's picture and title travel from the home page into its case study, using React's `ViewTransition`.
- **Skills show their evidence.** Select one on the About page and it lists the roles and projects whose own text mentions it. A skill with no match stays plain text.
- **Search covers everything.** Press <kbd>Ctrl</kbd> <kbd>K</kbd> or <kbd>/</kbd> and type a technology, a company or a project.
- **The HERMES rankings are computed.** Pick a document and follow it through both lists into the merged one, which is real reciprocal rank fusion.

## Motion

Most scroll effects are CSS scroll-driven animations, so text never waits for JavaScript. GSAP moves the headings, and Lenis smooths the wheel on the home page. With `prefers-reduced-motion` the page holds still.

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP, three.js, Framer Motion and Lenis. Supabase stores the settings, messages and comments behind a small admin console. Hosted on Vercel.

## Run it locally

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase keys
npm run dev
```

| Command              | What it does                  |
| -------------------- | ----------------------------- |
| `npm run dev`        | Development server            |
| `npm run build`      | Production build              |
| `npm run type-check` | TypeScript, no output         |
| `npm run lint`       | ESLint, zero warnings allowed |

<details>
<summary><b>Where things are</b></summary>

```
app/                    routes: home, about, projects/[slug], admin
components/public/      the sections of the public site
components/motion/      smooth scrolling, text reveals
lib/content/profile.ts  all copy, in English and German
lib/i18n/               interface strings
styles/                 design tokens, shared classes, scroll animations
```

</details>
