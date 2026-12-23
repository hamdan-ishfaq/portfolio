<a href="https://portfolio-hamdan-ishfaq.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/home-dark.png">
    <img src=".github/images/home-light.png" alt="The portfolio home page: the name Muhammad Hamdan Ishfaq in large type on light grey, with four facts in a rounded card beside a short introduction" width="100%">
  </picture>
</a>

# Portfolio

The personal site of Muhammad Hamdan Ishfaq, data and AI engineer. In English and German, light and dark.

**[portfolio-hamdan-ishfaq.vercel.app](https://portfolio-hamdan-ishfaq.vercel.app)**

## The idea

A recruiter should get the point in one screen and find proof in one click. The home page puts work experience first, in full, then shows two projects by their results. The case studies also state what didn't work.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/images/work-dark.png">
  <img src=".github/images/work-light.png" alt="JurisGuard's test result as ten named piles of squares, correct checks in green above each clause and mistakes in red below" width="100%">
</picture>

## Details worth opening

- **The piles are a real result.** JurisGuard checked ten clause types in 100 contracts. Each square is one check, counted from the published test file: right above the clause name, wrong below it. A switch shows two weaker methods on the same contracts.
- **The loads are sorted by HaulRank's own rules.** 58 synthetic loads leave the board one rule at a time until the best pair is left. The numbers come from running the project's scoring code on its demo data.
- **Results travel.** Opening a project carries its figure into the case study, using React's `ViewTransition`.
- **Skills show their evidence.** Select one on the About page and it lists the roles and projects whose own text mentions it. A skill with no match stays plain text.
- **Search covers everything.** Press <kbd>Ctrl</kbd> <kbd>K</kbd> or <kbd>/</kbd> and type a technology, a company or a project.

## Motion

Colour and movement are kept for meaning: green is right, red is wrong. Things move when that changes: a check turns from right to wrong, a load is ruled out. There is no animation library. The figures use the browser's own animations and one canvas, and the server sends the finished state, so nothing waits for JavaScript. With `prefers-reduced-motion` the page holds still.

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4, and three.js for the SAP process walkthrough. Supabase stores the settings, messages and comments behind a small admin console. Hosted on Vercel.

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
lib/content/profile.ts  all copy, in English and German
lib/content/clauses.ts  JurisGuard's test result
lib/content/loads.ts    HaulRank's demo board
lib/i18n/               interface strings
styles/                 design tokens, shared classes
```

</details>
