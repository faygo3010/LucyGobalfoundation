# Brief: Lucy Dzorgbenyiue Global Memorial Foundation

## What the site is
A website for Lucy Dzorgbenyiue Global Memorial Foundation, a non-profit (NGO) in Ghana. It explains the foundation's focus areas, shows how people can help, and takes enquiries (donation, volunteering, partnership, general). It is built from the business-website template (Next.js 16, Tailwind 4, GSAP, Resend, password-protected admin panel).

No verified public information about the foundation was found, so nothing is invented: no founders, dates, registration numbers, statistics, testimonials, partners or awards. Every unknown is a `// TO CONFIRM` placeholder (see `TO-CONFIRM.md`). There is no stats/impact section on purpose.

## Positioning
Tagline: "Opening doors for children, women and communities across Ghana." Plain, dignified and hopeful. Communities are partners, not subjects. Copy describes focus areas and how to help, never claimed results.

## Structure
- `/` hero photo, mission, five focus areas, current appeal, ways to help, commitments, gallery strip, closing CTA (Donate / Volunteer / WhatsApp)
- `/about` mission, vision, values, story and team (placeholders)
- `/programmes` Education, Community health, Women's livelihoods, Youth skills, Clean water
- `/gallery` stories from the field (admin-editable photos)
- `/get-involved` donation details, volunteer info, contact, enquiry form (`?type=donation|volunteering|partnership|general` preselects the topic)
- `/privacy` written for Ghana's Data Protection Act, 2012 (Act 843); processors Resend and Vercel
- `/admin` enquiries inbox, appeal and donation details, gallery uploads

Donations are by Mobile Money or bank transfer only. There is no online payment processing. The Donate buttons go to `/get-involved?type=donation`.

## Design
Preset D, warm and natural. Light theme: paper `#f6f1e7`, paper-deep `#efe6d6`, chalk `#fffaf1`, ink `#2a1d14`, terracotta `#a8441f`, gold `#e2a93b`, forest `#1f5a3d` (appeal and donation panels), night `#140d08`. Fraunces (SOFT/opsz) for headings, Geist for body. Soft rounded cards (1.5rem), pill buttons, fade-up reveals with slight blur (power3.out), reduced motion respected. Logo is an SVG sun-over-door mark in terracotta and gold.

Hero is `HeroPhoto.tsx` (shea.jpg, night gradient, slow Ken Burns). `HeroScrollVideo.tsx` is kept but unused, pending generated visuals.

## Content model (admin-editable)
- Appeal (`appeal` in `site-config.ts`): active toggle, label, headline, summary, target, example gifts ("amount | item"), small print.
- Donation details: free text lines shown on `/get-involved`.
- Gallery: title, place, caption, alt text, photo upload. Seeded with the four illustrative photos; the footer says "Some images are illustrative."

## Assumptions
- Domain `lucyglobalfoundation.org` is a placeholder.
- Mission and vision wording is a draft for the foundation to approve.
- Programmes are described as focus areas; which are active is to be confirmed.
- Enquiry email env vars were renamed `ENQUIRY_INBOX` / `ENQUIRY_FROM`.
