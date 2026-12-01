# dollsyear-site

The website for Doll's Year, at dollsyear.com. It's built with Next.js and turned into plain HTML files when it's published.

## Changing things by hand

| To change… | Edit this file | What to look for |
|---|---|---|
| The words on the page | `app/page.js` | The text between the tags, like `<h1>Doll's Year</h1>` |
| Social media links | `app/page.js` | Lines like `<a href="https://www.tiktok.com/@dollsyear">TikTok</a>`: the address goes in quotes, the label between the tags. Copy a line to add a new link. |
| Colors, typeface, text sizes | `app/globals.css` | The **Settings** block at the top |
| The title in the browser tab | `app/layout.js` | `title: "Doll's Year"` |
| The short description search engines show | `app/layout.js` | `description: "..."` |

Colors are hex codes: `#000000` is black and `#ffffff` is white.

## Seeing your changes on your own computer (optional)

You need [Node.js](https://nodejs.org) installed. In a terminal, from this folder:

```
npm install     # first time only: downloads the packages the site uses
npm run dev     # starts a preview at http://localhost:3000
```

The preview updates each time you save a file. Press Ctrl+C in the terminal to stop it.

## How changes go live

These steps work once the Netlify site is connected to this repo, with `main` as its production branch.

1. Changes are made on a branch and proposed in a pull request (PR).
2. Netlify builds a preview link for every PR, so you can see it before it's live.
3. When a PR is merged into `main`, Netlify publishes it to dollsyear.com automatically.

## What's in here

| Path | What it is |
|---|---|
| `app/` | The site's pages and styling |
| `next.config.mjs` | Tells Next.js to output plain HTML files |
| `netlify.toml` | Tells Netlify how to build the site |
| `package.json`, `package-lock.json` | The list of packages the site uses (Next.js and React), with exact versions locked |
