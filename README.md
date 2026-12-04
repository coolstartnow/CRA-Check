# CRA-Check

Self-assessment tool for the **Cyber Resilience Act** (Regulation (EU) 2024/2847). A short
series of questions gives a non-binding initial assessment of whether, and to what extent, a
product with digital elements falls under the CRA.

> **Disclaimer:** The result is a structured initial assessment based solely on your own
> answers. It is **not legal advice**. The regulation text, delegated and implementing acts
> and harmonised standards are authoritative. Content as of December 2026.

## Features

- **A single HTML file** (`index.html`): works fully offline, with no server, CDN, tracking
  or cookies. No data is transmitted or stored.
- **All 24 official EU languages**: BG, CS, DA, DE, EL, EN, ES, ET, FI, FR, GA, HR, HU, IT,
  LT, LV, MT, NL, PL, PT, RO, SK, SL, SV.
- **Embedded font**: Noto Sans (subset covering Latin, Greek and Cyrillic), so the page looks
  the same on every system.
- Light and dark mode, responsive layout, keyboard accessible, printable (also to PDF).

## What it checks

Up to 11 questions, depending on your answers:

1. **Scope:** product with digital elements, data connection, making available on the EU
   market, date of placing on the market (Art. 2, 3, 69)
2. **Exemptions:** medical devices, motor vehicles, civil aviation, marine equipment,
   national security, identical spare parts (Art. 2(2)–(7)), pure SaaS (pointer to NIS2)
3. **Role:** open source (non-commercial, commercial, steward under Art. 24), manufacturer,
   authorised representative, importer, distributor (Art. 13, 18–22)
4. **Classification:** default, important class I or II (Annex III), critical (Annex IV),
   harmonised standards or certification (Art. 32)
5. **Maturity** of vulnerability handling (Annex I Part II)

**The result shows:**
- the classification on a scale
- the conformity assessment procedure (module A, B+C, H, EUCC)
- duties by role and reporting obligations (24 h / 72 h / 14 days)
- a deadline timeline measured against today's date (11 Sep 2026 reporting obligations,
  11 Dec 2027 full application)
- penalties (Art. 64)
- a summary of your answers
- further links

## Usage

Open `index.html` in a browser:

```bash
xdg-open ~/cra/index.html
```

Choose the language at the top right. You can also set it in the URL, e.g.
`index.html?lang=fr`. Otherwise the page uses the browser's language setting and falls back
to German.

To publish the tool, place the file on any static web server.

## Building

`index.html` is generated from the sources in `build/` (requires Node.js):

```
build/
├── template.html   page layout, styles and logic
├── lang/*.js       one dictionary per language (de.js is the reference)
├── fonts/*.woff2   Noto Sans subsets, embedded as base64
├── build.js        validates all languages against de.js and writes ../index.html
└── sim.js          runs 14 answer paths per language against a built file
```

```bash
cd build
node build.js              # validate and write ~/cra/index.html
node sim.js ../index.html  # test all languages
```

`build.js` stops if a language has missing or surplus keys, different array lengths,
missing `{placeholders}`, a different number of HTML tags or empty strings. Set
`OUT=/path/file.html` to write somewhere else. The AGPL text is read from
`/usr/share/licenses/spdx/AGPL-3.0-or-later.txt`.

## Translations

The translations were machine-generated and have **not been reviewed by native speakers**.
This applies especially to Irish (GA) and Maltese (MT). Corrections are welcome. Only the
official text of the regulation on
[EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/2847/oj) is legally binding.

## Sources

- [Regulation (EU) 2024/2847 – EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/2847/oj)
- [BSI (Germany): Cyber Resilience Act](https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Informationen-und-Empfehlungen/Cyber_Resilience_Act/cyber_resilience_act_node.html)
- [European Commission: Cyber Resilience Act](https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act)

This tool is an independent project and is not affiliated with the BSI or the European
Commission.

## License

(c) 2026, Claude Hecker

Licensed under the **GNU Affero General Public License v3.0 or later**
(AGPL-3.0-or-later). The full license text is embedded in `index.html`.

Embedded font: Noto Sans, © 2022 The Noto Project Authors,
[SIL Open Font License 1.1](https://openfontlicense.org).
