# Focus Handbook

The company handbook for Focus Consulting, published at
<https://focusconsulting.github.io/focus-handbook/>.

It's built with [Docusaurus](https://docusaurus.io/), the same tool behind the
[Engineering handbook](https://focusconsulting.github.io/core-eng-handbook/).
Every page is a Markdown file in `pages/`.

## Fixing or updating a page

The published site has no edit links. Handbook maintainers make changes here in the repo.

1. Open the page's Markdown file under `pages/` on GitHub and click the pencil icon.
2. Make your change.
3. Choose **Create a new branch and start a pull request**, then ask someone to review it.

When the pull request merges into `main`, the site rebuilds and goes live in a couple of minutes.

## Adding a page

1. Create a `.md` file in the right folder under `pages/`. Start it with a `# Title` line.
2. Add the page to `sidebars.js`. Its id is the file path under `pages/` without `.md`
   (for example `pages/onboarding/buddies.md` is `onboarding/buddies`, and a folder's
   `index.md` is `folder/index`).

Search picks up new pages automatically.

## Formatting that works well here

- **The italic line under the title** becomes the page summary. Keep it to one sentence.
- **Callouts** for anything people mustn't miss:

  ```md
  :::warning[Pre-approval required]
  Book nothing until your manager approves the trip.
  :::
  ```

  Use `note`, `info`, `tip`, `warning`, or `caution`.
- **Link to other pages by file path**, such as `[Time off](time-off.md)`. The build fails on
  broken links, so a typo gets caught before it ships.

## Running it locally

Needs Node 20 or newer.

```bash
npm install
npm start
```

The site opens at <http://localhost:3000/focus-handbook/> and reloads as you edit.
Run `npm run build` to check for broken links before opening a pull request.

## Layout

| Path | What's there |
| --- | --- |
| `pages/` | Every handbook page, in folders that match the URLs |
| `sidebars.js` | The two sidebars: company handbook and delivery practices |
| `src/pages/index.js` | The homepage |
| `src/css/custom.css` | Focus colors, type, and page styling |
| `docusaurus.config.js` | Site settings, navbar, footer, search |
