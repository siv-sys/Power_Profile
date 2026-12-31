# Siv Sann, portfolio

Next.js (TypeScript), Tailwind CSS 4, shadcn/ui, Framer Motion, Lucide.

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

## Two designs, one site

The `V1 | V2` switch in the header moves between `/` (version 1) and `/v2` (version 2). On phones it sits in the bottom left corner.

- Version 1 lives in `src/components`, version 2 in `src/components/v2` with its colours and type in `src/app/v2.css`.
- Both read from `src/data/portfolio.ts`. `src/data/portfolio-v2.ts` only reshapes that content for version 2.
- The switch is `src/components/version-switch.tsx`.

## Edit your content

Everything the site says is in `src/data/portfolio.ts`: name, title, email, links, projects, skills and timeline. The page, the chat assistant and the social share image all read from it.

- **Projects:** a card shows "Live demo" when `demoUrl` is set and "GitHub" when `repoUrl` is set. Filters come from the categories in use, so a Web3 tab appears when you add a project with `category: "Web3"`.
- **Layout:** the bento grid is set for one to four, six and eight cards. For other numbers, add a row to `layouts` in `src/components/projects.tsx`.

- **Photo and CV:** replace `src/assets/siv-sann.webp` (square) and `public/siv-sann-cv.pdf`, keeping the same names.

## Animation

`<Build>` in `src/components/build.tsx` makes the cursor trace and fill whatever you wrap in it, the first time it scrolls into view. Speeds are the constants at the top of `src/lib/builder.ts`. The opening animation is in `src/components/intro.tsx`. Each version opens with its own logo: version 2's is in `src/components/v2/intro.tsx`. Version 2 uses `<Build>` too: its labelled cursors do the drawing, and its colours are set at the top of `src/app/v2.css`. All of it is off for visitors who ask for reduced motion.

## Chat assistant

By default it answers from `portfolio.ts` in the browser, with no API and no cost. To have Claude answer, set these in `.env.local`:

```
NEXT_PUBLIC_AI_CHAT=1
ANTHROPIC_API_KEY=your-key
```

The key stays on the server in `src/app/api/chat/route.ts`, which limits each visitor to 15 questions per 10 minutes. If the API fails, the built-in answers take over.

## Contact form

Set `NEXT_PUBLIC_FORM_ENDPOINT` to any URL that accepts a JSON POST (Formspree, for example). Without it, the form opens the visitor's email app with the message filled in.

## Deploy

Push to GitHub, import the repo in Vercel, and add the same environment variables there. Set `NEXT_PUBLIC_SITE_URL` to your live address so the share image works.
