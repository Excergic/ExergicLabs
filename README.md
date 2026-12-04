# ExergicLabs portfolio

A Next.js 15 / React 19 / TypeScript portfolio for an independent GTM engineer.

## Local review

```sh
npm install
npm run dev
```

Open http://localhost:3000. For a production preview, run `npm run build` followed by `npm start`.

## Checks

```sh
npm test -- --runInBand
npm run build
```

The hero has a single call to action, **Book a call**, which opens the Calendly link in `app/site-config.ts` (the navigation and contact section link there too). Case studies show two animated system diagrams: the GTM engineering system (data mining to personalized DM) and the marketing engineering system (Data, Brain, Harness and Tools, with two human approval checkpoints). Below them, a carousel plays the system walkthrough videos from YouTube inside the cards. Old `/projects` and `/case-studies` routes redirect to the case studies.

## Content and contacts

Contact destinations live in `app/site-config.ts` and were retained from the existing repository. No social profiles were present.

Walkthrough videos are listed in `walkthroughs` in `app/components/SystemWalkthroughs.tsx`. To link a walkthrough to its code, a skill or an .md file, add `code: { href, label }` to its entry. The marketing system shows no speed or volume figures until they are confirmed as the site owner's own results.

Optional future assets: workflow screenshots, verified social URLs, and a code link for the Workflows.io walkthrough.
