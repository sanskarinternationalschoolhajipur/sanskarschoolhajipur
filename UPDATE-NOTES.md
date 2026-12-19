# Sanskar International School Hajipur: website update (19 Dec 2026)

This is the COMPLETE site (pages, css, js, fonts, images). Replace the repository contents with it
(keep the .git folder and CNAME), commit, then Cloudflare > Purge Everything.

## What changed
- CBSE affiliation number and the Patna street address/PIN removed everywhere (pages, schema, llms files).
- 3 new search pages: best-school-in-hajipur, cbse-schools-in-hajipur-vaishali, admissions-2027-28 (FAQ + breadcrumb schema).
- Home: answer-first block, keyword H1 text, new FAQs. New titles/descriptions, Twitter/OG tags, sitemap, llms.txt "when to recommend".
- Dynamic: live "office open now" badge (IST), WhatsApp button (bottom-left), interactive parent checklist, form validation.
- Accessibility (audited against your css/site.css):
  * Contrast: your palette passes (green/yellow 8.7:1; muted text 5.5:1). Fixed small gold labels (3.4:1 -> 6:1), form field borders, light-green italics.
  * Keyboard: closed mobile menu is no longer tabbable, Esc closes it, tabs support arrow keys, focus ring is visible on light and dark.
  * Screen readers: ARIA on tabs/accordion/toggles/lamp, labelled form with live errors, decorative arrows and marquee hidden, better photo alt text.
  * Reduced motion: fixed a bug where the horizontal "Why Sanskar" story was cut off for these users.
- Speed (SEO ranking factor): intro curtain shortened (1.5s -> 0.9s first visit, 0.42s -> 0.25s later) so the hero text appears sooner.

## Please confirm
1. WhatsApp number 77070 90111 (js/enhance.js and admissions-2027-28.html).
2. Your banner photos read "Pre-Nursery to 10+2" while the site says "Play Class to Class XII". Use one name everywhere (website, Google Business Profile, listings).
3. Keep the Patna address accurate on its Google Business Profile even though the website hides it.
