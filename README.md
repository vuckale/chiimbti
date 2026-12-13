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

## Static profile pages

The homepage links to eight character pages under `characters/` and 16 MBTI profiles under `types/`. Each directory contains an `index.html` with the full English profile. JavaScript enables Japanese translations and the theme switcher.

After editing profile data, translations, shared page markup or navigation, run `node scripts/build-profiles.mjs` with Node.js 18 or newer. Commit the updated homepage and generated pages together. Run `node scripts/build-profiles.mjs --check` to check for stale output without writing files.

The generator uses only Node.js built-ins. Deploy the files as-is on a static host that serves directory indexes. To preview clean URLs locally, run `python3 -m http.server 8000` and open <http://localhost:8000/>.
