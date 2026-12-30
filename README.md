# Wong Zhen Yi’s coding portfolio

Live at https://wong-zhen-yi.github.io/Wong-Coding-Portfolio/

A static portfolio featuring Budget Terminal, Computer Link, Rubicon, Duplicate Tab, OpenFlow, OpenCutStudio, Semicon Industry Singapore, Device Simulator, Render Link, Zombied, Repo Macro, File Manager, Linux Fan Control, Monitor Chooser, local-llm, and Deb Installer. Screenshots and demo videos show demo holdings in Budget Terminal, simulated devices in Computer Link, and fictional media in Rubicon.

Open `index.html` in a browser. The site uses HTML and CSS and works without a build step or runtime dependencies. To serve it locally, run `python3 -m http.server 8000` from the repository root and visit `http://localhost:8000`.

- `index.html` contains the homepage and project list.
- `budget-terminal.html`, `computer-link.html`, `rubicon.html`, and `open-flow.html` contain the project case studies.
- `404.html`, `sitemap.xml`, and `robots.txt` cover missing pages and search engines.
- `styles.css` contains the shared styles and palette.
- `assets/` contains the demo screenshots, videos, posters, social-preview images, icon, and the self-hosted Bricolage Grotesque font and its license.

## Updating the portfolio

The three large showcases and thirteen additional projects live in `index.html`. Keep the contact details in sync with `assets/Wong-Zhen-Yi-Resume.pdf`. All eight videos are local and start on request. Shared playback and fallback behaviour lives in `video.js`.

The Budget Terminal benchmark is a three-run median for the synthetic pair discovery probe at revision `27e70909`. When updating it, check equivalence and update the homepage, case study and bar width together.

## Browser checks

Run these commands from the repository root with Node.js installed. The dependencies are for testing only.

```sh
npm install --no-save --package-lock=false playwright-core@1.66.1
npx playwright-core install --with-deps webkit
node tests/portfolio.cjs
```

GitHub Actions runs the same checks on pushes and pull requests.
