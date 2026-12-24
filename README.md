# tapetown-tools-hub (Tapetown Audio Tools & Directories)

The page at [tools.tapetownstudio.com](https://tools.tapetownstudio.com/): fifteen free browser tools for recording, mixing and mastering, a read-only MCP server and five music directories, all made by [Tapetown Studio](https://www.tapetownstudio.com/).

## What this site hosts

- **16 MIT open-source audio tools** organized across 5 record-making workflow stages (Room Setup & Live Tracking, Multitrack Prep & Mix Revisions, Outboard & Patchbay, Mastering, Streaming & Physical Release, and Credits, Rights, Archiving & Release Discovery).
- **5 free public indie music directories** (312 verified independent record labels across 17 genres, 78 verified live sessions 2016-2026, vinyl pressing plants, cassette duplication plants, and independent music blogs).
- **Zero-dependency static HTML + Option A monochrome manual design** (`#ffffff` background, `#000000` ink, `1px dashed` rules, `0px` corners, self-hosted Hanken Grotesk and IBM Plex Mono).
- **Progressive-enhancement Stage & Keyword Filter Bar** (`site/public/app.js`) that works with zero runtime dependencies while keeping every tool, directory, spec matrix row, playbook, and FAQ visible in static HTML without JavaScript.
- **Structured machine-readable metadata**: Schema.org `JSON-LD @graph` (`Organization`, `Person`, `CollectionPage`, `BreadcrumbList`, `ItemList` of 21 items, `FAQPage`), `/llms.txt`, `/robots.txt`, and `/sitemap.xml`.

## Pre-deploy asset note

Ensure the 1200x630 OpenGraph card image is placed at `site/public/og-card.png` prior to Cloudflare Workers deployment so `https://tools.tapetownstudio.com/og-card.png` resolves cleanly for social and search previews.

## Local development & verification

Run the Node verification test suite:

```sh
node --test test/hub.test.mjs
```

Preview locally:

```sh
npm run dev
```

## About Tapetown Studio

Built by [Tapetown Studio](https://www.tapetownstudio.com/): mix studio in central Aarhus (open and operating), recording studio on Djursland, and [The Reserve](https://thereserve.dk/) at Friland on Djursland inside Mols Bjerge National Park (about 30 minutes from Aarhus, under 10 minutes from Aarhus Airport), opening in 2027.

- **Rasmus Bredvig**: producer and mixing engineer ([profile](https://www.tapetownstudio.com/rasmus-bredvig), ORCID `0009-0009-3449-3097`)
- **Gustav Scheel**: mixing and mastering engineer ([profile](https://www.tapetownstudio.com/gustav-scheel))
- Mastering is handled in-house (Gustav Scheel), and with Emil Thomsen at ET Mastering.

## License

MIT License. See [LICENSE](LICENSE).
