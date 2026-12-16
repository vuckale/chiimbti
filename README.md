# Chiikawa × MBTI Personality Test

An unofficial fan quiz that matches you with a Chiikawa character based on your answers to 20 standard or 36 advanced MBTI-inspired questions.

- Explore how all 16 personality types map to eight characters.
- Compare the quiz's matches with other fan interpretations.
- Learn what the four MBTI preference pairs mean. The site is available in English and Japanese.

## Run locally

Open `index.html` in a browser. The site uses HTML, CSS, and JavaScript and runs without a build step.

## Advanced test questions

Advanced mode adds four original questions per preference pair. The items use everyday scenarios to cover different expressions of each preference, with two plausible answers in each situation. Their design draws on the Foundation's definitions of the four pairs. [Myers & Briggs Foundation](https://www.myersbriggs.org/my-mbti-personality-type/the-mbti-preferences/)

Research comparing versions of the Big Five Inventory found trade-offs between questionnaire length and measurement quality. This informed the choice to sample more situations. The accuracy of this fan quiz has yet to be measured. [Soto & John (2017)](https://www.colby.edu/wp-content/uploads/2013/08/Soto_John_2017b.pdf)

## Credits

Character matches are fan interpretations. Chiikawa artwork belongs to Nagano and the respective rights holders.

## English and Japanese pages

The homepage links to eight character pages under `characters/` and 16 MBTI profiles under `types/`. The Japanese homepage and matching profiles live under `ja/`. Each URL serves complete HTML in its own language. The language switcher links to the equivalent page and keeps an active quiz in memory on the web.

Edit the root `index.html` and the scripts in `scripts/`. The generator owns the marked sections of the homepage, both sets of profiles and all of `ja/`. The `siteRoot` setting in `scripts/build-profiles.mjs` points to the GitHub Pages test site at `https://vuckale.github.io/chiimbti/`. Before moving to a production domain, change that setting to the new public URL with a trailing slash and regenerate the pages. This updates canonical and alternate language URLs. English is the default for other languages.

After editing profile data, translations, shared page markup or navigation, run `node scripts/build-profiles.mjs` with Node.js 18 or newer. Commit the updated homepage and generated pages together. Run `node scripts/build-profiles.mjs --check` to check for stale output without writing files.

The generator uses only Node.js built-ins. Deploy the files as-is on a static host that serves directory indexes. To preview clean URLs locally, run `python3 -m http.server 8000` and open <http://localhost:8000/>.

## Search indexing

The same generator creates `sitemap.xml`, a sitemap directive in `robots.txt`, and JSON-LD for every page. The sitemap lists the English and Japanese canonical URLs. The homepage data describes the quiz and its visible FAQ. Profile pages describe the subject and breadcrumb trail. After changing FAQ copy or the public site URL, regenerate and commit these files with the HTML.

On GitHub Pages the project lives under `/chiimbti/`. Google reads robots.txt at the host root, so the project's copy only takes effect when deployed at a domain root. To request indexing of the test deployment, submit `https://vuckale.github.io/chiimbti/sitemap.xml` in the verified property's Google Search Console Sitemaps report. For a production launch, use the regenerated sitemap on the production domain.

## Personalized result cards

The quiz draws a 1600 × 976 PNG in the browser. The optional name stays on the current card and is included in the exported image. Quiz history and shared URLs omit it. Share card uses the device share sheet for PNG files when available, then falls back to copying the image or downloading it. Save PNG always requests a download. Serve the site over localhost or HTTPS for image export and sharing.

The eight source portraits in `assets/portraits/` come from the [official anime character page](https://www.anime-chiikawa.jp/chara.html) (© Nagano / Chiikawa rights holders). The filenames correspond to the existing fallback URLs in `scripts/portraits.js`. Serving these files from the same origin allows local canvas export. The cards are unofficial fan art. Rakko, Furuhonya and Momonga have themed fan cards instead of in-story licenses.
