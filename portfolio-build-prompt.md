# Personal Portfolio — Build Prompt

## Your task

Build me a personal software engineer portfolio website. Before writing any content or code, **read `professional-details.md` in full** and extract my real details from it — name, title, bio, work history, skills, projects, education, contact info, social links, whatever is in there.

Every piece of content on the site (headline, about copy, project descriptions, skills list, contact links) must come from that file. Do **not** invent companies, achievements, projects, or skills that aren't in it. If something the layout below expects isn't present in the file (e.g. no testimonials), leave that piece out entirely rather than making something up.

---

## Tech stack (fixed — do not substitute)

- **Framework:** Next.js 14+, App Router, TypeScript
- **Styling:** Tailwind CSS. No MUI/Chakra/Bootstrap. If you use shadcn/radix primitives for accessible behavior (dialogs, tooltips), restyle them fully — they should not look like their default theme.
- **Content management:** No external CMS (no Contentful, Sanity, Strapi, Notion API, etc.). All content lives inside the project itself — structured TypeScript/JSON data files, or MDX for longer project write-ups — imported straight into the components. I should be able to update my portfolio by editing a local file, not logging into a dashboard.
- **Animation:** Framer Motion or plain CSS transitions/keyframes — not both haphazardly. Respect `prefers-reduced-motion`.
- **Fonts:** `next/font` (self-hosted, no render-blocking Google Fonts `<link>` tags).
- **Images:** `next/image` throughout.
- **Deploy target:** Vercel-ready, but must also run cleanly with `next build && next start`.

---

## Site structure

1. **Hero** — name, role/title, a short one-line positioning statement (not a generic tagline), primary CTA (e.g. view work / contact), maybe a secondary CTA (resume download).
2. **About** — short narrative bio in first person, pulled from the file, not padded with filler.
3. **Projects** — each project as its own card/section: name, what it is, stack used, my role/impact, links (live/repo) where available.
4. **Skills** — grouped sensibly (e.g. languages, frameworks, tools) rather than one giant undifferentiated grid.
5. **Contact** — real contact methods from the file (email, LinkedIn, GitHub, etc.), presented simply — no generic contact form unless the file indicates I want one.

Overall tone: **professional and clean**, like the portfolio of a working software engineer — not a marketing landing page, not a design-agency showcase.

---

## The important part: this must NOT look AI-generated

This is the part I care most about. Generic AI-built portfolios are extremely recognizable at this point, and I want the opposite of that. Specifically avoid:

- The centered "Hi, I'm [Name] 👋" hero with a rounded profile photo and a soft glowing purple/blue gradient blob behind it. This is the single most overused AI-portfolio pattern — do not use it.
- Default Inter font with no pairing. Pick a deliberate typeface pairing (a distinctive font for headings, a clean workhorse for body text) — something with a point of view, not the default.
- Saturated, rainbow-ish gradient text on headlines, or gradient buttons everywhere.
- Glassmorphism / frosted-glass cards, or heavy drop-shadows on every single element.
- Perfectly symmetric, center-aligned-everything layouts. Real designers use asymmetry, off-grid placement, and intentional whitespace.
- The generic "skills" section made of identical rounded-square icon chips (Devicon-style) floating in a centered flex-wrap grid.
- Cursor-follow blobs, floating particle backgrounds, or generic scroll-triggered fade-up-on-everything animation (every single section sliding up + fading in identically reads as templated).
- Stock "Passionate developer who loves solving problems and building amazing products" boilerplate copy — use my actual voice from the file.

Instead:
- Choose **one deliberate, restrained color palette**: a single accent color plus a well-considered neutral scale (not five saturated colors competing for attention). Support light/dark if it fits, but don't make dark-mode-with-neon-accent the default just because it's common in AI output.
- Let typography do more of the work than color or effects — strong hierarchy, considered line-height and measure, real editorial structure.
- Use grid-based layout with intentional breaks in the grid rather than forcing every section into the same centered-column template.
- Animations should be **purposeful, not decorative**: a subtle hover state on a project card, a considered reveal on scroll for one or two key moments — not applied uniformly to every element on the page. Fewer, better-timed animations read as human-designed; animating everything reads as templated.

---

## Non-functional requirements

- Fully responsive (mobile-first).
- Accessible: semantic HTML, proper heading hierarchy, sufficient contrast, keyboard-navigable, alt text on images.
- Performant: optimized fonts/images, no layout shift, good Lighthouse scores.
- Basic SEO: proper `<title>`/meta description, Open Graph tags using my real name/role.
- Clean, readable project structure (organized `components/`, `data/` or `content/`, `app/` routes) so it's easy for me to maintain going forward.

## Deliverable

Full working Next.js project: file structure, all components, all styling, content wired in from `professional-details.md`. Ready to run with `npm install && npm run dev`.