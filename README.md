<p align="center">
  <img src="icons/hubly-192.png" alt="HubLy logo" width="96" height="96">
</p>

<h1 align="center">HubLy</h1>

<p align="center">
  <b>All my Ly tools in one place, listed automatically from GitHub.</b><br>
  No account. No backend. Installable as an app.
</p>

<p align="center">
  <a href="https://paracry.github.io/HubLy/"><b>Open the live tool →</b></a>
</p>

> The home page for the Ly tools by Ashish Rai. It is a client-side web app that reads my public GitHub repositories.

---

## What it does

HubLy reads my public GitHub repositories and lists every tool that is live on GitHub Pages. Each tool shows up as a card with its own name, description and icon, so you can search, pin and open them from one place.

## Why

I build small browser tools, and each one lives in its own repository. A hub that finds them by itself means a new tool appears without anyone editing a list.

## Features

- **Automatic list.** A repository is listed when it belongs to `paracry`, has GitHub Pages turned on and its name ends in `ly`. HubLy leaves itself out.
- **Cards read from each tool.** Name, description and icon come from the tool's web manifest. If those are missing, HubLy falls back to the page title, the meta description and the page icon.
- **Search** tools by name or description.
- **Pin to top** the tools you use most.
- **Hide** tools you don't need, and bring them back with **Show hidden**.
- **Copy link** for any tool.
- **Add a link** to anything else, with a name, a link and an optional note. You can remove added links later.
- **Newest first.** Tools are sorted by their last update.
- **Refresh from GitHub** with one tap. The list is cached for 10 minutes, and a status line shows when it last synced.
- **Works when GitHub is limited.** If GitHub can't be reached or the request limit is hit, HubLy shows the last saved list.
- **Install as an app.** Android and desktop browsers show an install option. On iPhone and iPad, a short guide explains Add to Home Screen.

## How to use it

1. Open the [live tool](https://paracry.github.io/HubLy/).
2. Search, or tap a tool to open it.
3. Tap **⋯** on a tool to pin it, hide it, copy its link or remove a link you added.
4. Use **⋯** at the top for **Add a link**, **Show hidden**, **Install app** and **Clear saved data**.

## Privacy

HubLy has no accounts, no analytics and no backend. Your pins, hidden tools and added links are saved in your browser only, and **Clear saved data** removes them.

It makes two kinds of requests: the public GitHub API for the repository list, and each tool's own page and manifest on GitHub Pages.

## Browser support

| Browser | Support |
|---|---|
| Chrome / Edge (desktop and Android) | Full, with an **Install app** option |
| Safari (iPhone / iPad) | Works in the browser. Install from **Share → Add to Home Screen** |
| Other modern browsers | Runs in the browser. Install options vary |

## Tech

- Plain HTML, CSS and vanilla JavaScript in a single file (`index.html`), with no frameworks, build step or dependencies
- GitHub REST API (unauthenticated) for the repository list
- localStorage for the cached list, pins, hidden tools and added links
- Web app manifest and a service worker that caches the app shell for offline opening
- Hosted on GitHub Pages

To list your own tools, change `USER` near the top of the script in `index.html`. `TOPIC` limits the list to repositories with one GitHub topic, and `EXCLUDE` skips named repositories.

GitHub limits unauthenticated API requests per hour for each network. When that happens, HubLy shows the saved list until it can refresh.

## Author

Built by **Ashu**.
