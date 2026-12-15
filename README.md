# Faizaan Ahmed — Portfolio

A small, fast personal portfolio built with React and Vite. Plain CSS, no UI framework, about 52 KB of JavaScript (gzipped).

**Look:** electric blue, ink navy and paper, with flicks of yellow paint. Giant Inter Tight headlines, JetBrains Mono labels, a faint blueprint grid and hairline rules for the technical feel. The paint splats are generated in code (`src/components/Splat.jsx`), so there are no image files.

## Run it

```bash
npm install
npm run dev        # local development at http://localhost:5173
npm run build      # production build into /dist
npm run preview    # preview the production build
```

Requires Node 18 or newer.

## Edit everything in one place

Open **`src/config/site.js`**. It holds your contact details, social links, projects, about text, technologies and services.

| Setting | What it does |
| --- | --- |
| `contact.email` | Powers the "Email me" button, the footer Email link, and the enquiry form fallback |
| `contact.whatsapp` | WhatsApp number, digits only with country code (e.g. `919876543210`) |
| `contact.formEndpoint` | Optional. A Formspree (or similar) URL. When set, the enquiry form posts to it directly |
| `social.github` / `social.linkedin` | Full profile URLs for the footer |
| `coordinates` | Small technical detail in the hero. Set to `""` to hide it |
| `about.highlight` | The word in the About headline that sits on the yellow paint swipe |

Anything left as `""` is treated as "not set yet":

- Footer links show as plain, non-clickable text.
- The Email and WhatsApp buttons scroll to the enquiry form instead.
- The enquiry form tells visitors it isn't connected yet.

### How the enquiry form sends

1. If `contact.formEndpoint` is set, it posts the enquiry there.
2. Otherwise, if `contact.email` is set, it opens the visitor's email app with the message pre-filled.
3. Otherwise, it shows a "not connected yet" notice.

## Project previews

Each project sits in a browser-style frame. What it shows, in priority order:

1. **A screenshot**, if you set `screenshot` for that project (e.g. `"/screenshots/fittrack.png"`, with the image placed in `public/screenshots/`). Landscape images around 1600×1000 work best.
2. **The real live site**, embedded and scaled to fit the frame. This is the default. It only loads when the frame scrolls near the viewport, so the page stays fast. Free hosts such as Render can take a few seconds to wake up, so a loading panel shows first.
3. **A typographic panel**, if you set `livePreview: false`.

If a project's site refuses to be embedded (some sites send headers that block iframes), the frame will show an empty or error page. In that case take a screenshot of the site, save it in `public/screenshots/` and set the `screenshot` path. A screenshot is also the most reliable option for visitors on slow connections.

## Project structure

```
src/
  config/site.js        ← all editable content
  components/           ← Navbar, Hero, Work, ProjectCard, BrowserFrame,
                          LivePreview, PreviewPanel, About, Capabilities,
                          Contact, ContactForm, Footer,
                          plus Splat (paint), Button, Reveal, SectionHeading, Icons
  hooks/                ← useInView (scroll reveal), useActiveSection (nav highlight)
  index.css             ← design tokens (colours, type) and all styles
index.html              ← SEO metadata, Open Graph tags, JSON-LD, fonts
public/                 ← favicon, robots.txt, screenshots/
```

Colours live at the top of `src/index.css` (`--blue`, `--yellow`, `--navy`, `--paper`, `--ink`). Change them there to re-theme the whole site.

## Before you launch

- Fill in the contact details and social links in `site.js`.
- Check that both project previews display properly, or add screenshots.
- Add `<link rel="canonical" href="https://your-domain.com/" />` in `index.html` once you have a domain.
- Optionally add an `og:image` meta tag with a preview image for link sharing.
- Deploy the `dist` folder to Netlify, Vercel, Cloudflare Pages or GitHub Pages.
