# NEUROGUIDE — Developmental, Mental Health & Intellectual Disability Learning Guide

An accessible, multilingual-ready, low-code educational website built with **HTMX, Alpine.js, Vue, JavaScript, Tailwind CSS, Mermaid, Chart.js, and _hyperscript**. The home page is `index.html`; topic articles are loaded into the main content panel by HTMX.

> **Educational disclaimer:** This project is not a diagnostic tool, medical advice, a clinical guideline, or legal advice. It does not replace assessment by an appropriately qualified professional. In an immediate safety emergency, contact the relevant local emergency or crisis service.

## 1. Project structure

```text
NeurodiversityGuide/
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   └── site.css
│   └── js/
│       └── app.js
└── content/
    ├── en/
    │   ├── overview.html
    │   ├── developmental.html
    │   ├── mental-health.html
    │   ├── intellectual.html
    │   ├── overlap.html
    │   ├── assessment.html
    │   ├── support.html
    │   └── glossary.html
    └── ja/
        ├── overview.html
        ├── developmental.html
        ├── mental-health.html
        ├── intellectual.html
        ├── overlap.html
        ├── assessment.html
        ├── support.html
        └── glossary.html
```

## 2. Technology map

| Technology | Role in this project |
|---|---|
| HTMX 2.0.11 | Fetches independent topic HTML fragments into `#content`; no SPA router or backend is required. |
| Alpine.js 3.17.6 | Toggles the design-settings panel with declarative attributes. |
| Vue 3.5.48 | Powers the searchable glossary widget inside the dynamically loaded glossary fragment. |
| JavaScript | Locale routing, theme and typography controls, chart and diagram initialisation, and HTMX lifecycle handling. |
| Tailwind CSS browser 4.3.5 | Utility-first layout and rapid prototyping. |
| Mermaid 12.4.1 | Shows the relationship between developmental, neurodevelopmental, intellectual, and mental health concepts. |
| Chart.js 4.6.3 | Draws the three adaptive-functioning domains as a conceptual diagram. |
| _hyperscript 0.9.94 | Implements a small reading-help toggle directly in HTML. |
| Project-owned EaseMotion CSS layer | Reusable CSS easing tokens, entrance effects, and reduced-motion support. “EaseMotionCSS” is not treated as an external package because a verifiable maintained package by that exact name was not identified. |

All third-party libraries are pinned to explicit CDN versions in `index.html`. These are version pins, not a promise that every version is the newest one forever. Check upstream release notes before upgrading.

## 3. Run locally

Do **not** open `index.html` directly as a `file://` URL. Browsers restrict fragment requests from local files. Serve the folder over HTTP instead.

### macOS / Linux / Windows with Python

1. Extract the project folder.
2. Open Terminal / PowerShell in the `NeurodiversityGuide` folder.
3. Run:

```bash
python3 -m http.server 8000
```

4. Open `http://localhost:8000` in a browser.
5. Select a topic in the left navigation. HTMX requests the matching `content/<locale>/<topic>.html` file and inserts it into the article region.
6. Stop the server with `Ctrl+C`.

If `python3` is not available, use the equivalent local static server provided by your editor or development environment.

## 4. Language support

- English and Japanese have translated topic fragments in `content/en/` and `content/ja/`.
- The interface selector also includes Simplified Chinese, Korean, Spanish, and Nepali.
- For those additional locales, the interface labels are translated but article content currently falls back to English. A visible notice identifies this fallback; it is not presented as a completed article translation.
- To add a language, create a folder such as `content/zh/` with the same eight filenames, add a dictionary in `assets/js/app.js`, and update `articleLocale()` to route that locale to its folder.

The locale routing is deliberately simple: add a partial, update the dictionary, and the existing HTMX navigation continues to work.

## 5. Visual and accessibility features

- Themes: light, dark, sepia, ocean, forest, and high contrast.
- Typeface families: Gothic / sans serif, Mincho / serif, and monospace. The serif and sans-serif stacks include common Japanese system fonts where available.
- Text styles: normal and italic.
- Text sizes: small, default, large, and extra large.
- Layout density: comfortable and compact.
- Responsive navigation, semantic landmarks, keyboard focus indicators, skip link, accessible canvas labels, and a text/table explanation alongside charts.
- CSS animations use reusable easing tokens and respect `prefers-reduced-motion`.

### Why both Alpine and Vue?

They are used for distinct, small tasks rather than competing to control the same DOM region. Alpine handles the global settings panel; Vue mounts only inside the glossary fragment. HTMX owns loading and replacing the article fragment.

## 6. How the diagrams should be interpreted

The Mermaid flowchart is a **conceptual relationship map**, not a diagnostic decision tree. It distinguishes the broad term “developmental disability,” the ICD-11 neurodevelopmental grouping, intellectual development disorder, and mental health conditions. Dashed arrows mean possible inclusion or co-occurrence, not causation.

The Chart.js doughnut uses three equal visual segments to name the conceptual, social, and practical domains of adaptive functioning. Equal segments are a design choice only. They are **not** scores, prevalence, severity, or measures of relative importance.

## 7. Clinical and terminology notes

- “Developmental disability” is a broad public-health and service term; its definition varies by jurisdiction.
- “Neurodevelopmental disorders” is a clinical grouping in ICD-11.
- Intellectual disability / disorders of intellectual development requires consideration of both intellectual functioning and adaptive behaviour, with onset during the developmental period. An IQ score alone is not sufficient.
- Mental health conditions can co-occur with neurodevelopmental conditions. Co-occurrence does not establish causation.
- Do not attribute new symptoms automatically to an existing disability. Consider physical health, pain, medication effects, trauma, environment, and mental health.
- Individual language preferences differ. Respect the person's preferred identity-first or person-first language.

## 8. Production notes

This version is a low-code static prototype. It loads third-party libraries from public CDNs and uses Tailwind's browser / Play CDN. Tailwind documents that the Play CDN is intended for development, not production. For a production deployment:

1. Install Tailwind CSS using its official CLI or build-tool integration.
2. Generate a static CSS file and replace the browser CDN script with that compiled stylesheet.
3. Consider self-hosting pinned JS dependencies, or use an approved CDN with integrity and content-security controls.
4. Add a restrictive Content Security Policy, security headers, accessibility testing, and link checking.
5. Review the medical content with qualified clinicians and people with lived experience before using it as a formal service resource.

There is no database, analytics, login, patient data collection, or server-side processing in this project.

## 9. Sources

The educational content is based on these authoritative reference resources. Check their current versions before clinical, legal, or administrative use.

- World Health Organization — [International Classification of Diseases (ICD)](https://www.who.int/standards/classifications/classification-of-diseases)
- World Health Organization — [Mental disorders](https://www.who.int/news-room/fact-sheets/detail/mental-disorders)
- U.S. Centers for Disease Control and Prevention — [Developmental Disability Basics](https://www.cdc.gov/child-development/about/developmental-disability-basics.html)
- American Psychiatric Association — [What is Intellectual Disability?](https://www.psychiatry.org/patients-families/intellectual-disability/what-is-intellectual-disability)
- World Health Organization — [Disability](https://www.who.int/health-topics/disability)

## 10. License and reuse

This project code is provided as a starter template. Review the licences and terms of each external dependency before redistribution or commercial use. Educational text should be reviewed and localised for the jurisdiction where the site will be used.
