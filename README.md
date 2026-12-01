# dollsyear-site

The website for Doll's Year, at dollsyear.com. It's built with Next.js and turned into plain HTML files when it's published.

## Changing things by hand

| To change… | Edit this file | What to look for |
|---|---|---|
| The words on the page | `app/page.js` | The text between the tags, like `<h1>Doll's Year</h1>` |
| Social media links | `app/page.js` | Each `<a ...>` block: the address goes in `href="..."`, the label (read aloud by screen readers) in `aria-label="..."`, and the icon is the `<Si... />` tag. Copy a block to add a link, and add the new icon's name to the `import` line at the top of the file (otherwise the build fails). Icon names are listed at react-icons.github.io/react-icons (search "Simple Icons"). |
| Colors, typeface, text and icon sizes | `app/globals.css` | The **Settings** block at the top |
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
| `package.json`, `package-lock.json` | The list of packages the site uses, with exact versions locked: Next.js and React (the site framework) and react-icons (the social media icons) |
