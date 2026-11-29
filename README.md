# Nithin Kumar M — Portfolio

Personal portfolio and résumé, built with Next.js, TypeScript, and Tailwind CSS.

[Portfolio](https://portfolio.nithin0x.space/) · [Blog](https://nithin0x.space)

## Development

Use Node.js 22.18 or newer in the 22.x series.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Content updates

- Profile, experience, projects, and skills: `src/data/`
- Page sections: `src/components/`
- Styles: `src/app/globals.css`
- Downloadable résumé: `public/Nithin-Kumar-M-Resume.pdf`

Refresh posts from [myblogsite](https://github.com/nithin0x/myblogsite) with Git installed:

```sh
npm run sync:blog
```

Commit the updated `src/data/blog-posts.json`; deployment uses this saved content.

## Build and check

```sh
npm run lint
npm run test:sync
npm run build
npm run typecheck
npm run check:export
```

The static site is exported to `out/`. Preview it with Python 3:

```sh
python3 -m http.server 4174 --directory out
```

Open [localhost:4174](http://localhost:4174).

## Deployment

Pushes to `main` deploy through [GitHub Actions](.github/workflows/deploy.yml). Set **Settings → Pages → Source** to **GitHub Actions**.
