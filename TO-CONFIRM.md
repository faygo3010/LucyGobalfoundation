# To confirm before launch

Search the code for `TO CONFIRM` and `VISUALS-PENDING`.

## Details the foundation must supply
- [ ] Exact registered name, NGO registration number and registering body (`siteConfig.registrationNo`, footer)
- [ ] Registered office / town or region (`registeredOffice`, `serviceArea`)
- [ ] Phone, WhatsApp number, public email (`site-config.ts`, `.env.example` `ENQUIRY_INBOX`)
- [ ] Real domain (`domain`, `url`; also the share link in `waysToHelp`)
- [ ] Social profile links (`socials`)
- [ ] Mobile Money network, number and account name; bank name, account name and number (admin: Appeal & donations, default in `defaultDonationDetails`)
- [ ] Mission and vision wording (`about`)
- [ ] Our story: who started the foundation, when and why (`about.storyPlaceholder`)
- [ ] Team and trustees, with consent (`about.teamPlaceholder`)
- [ ] Which programmes are active and their real activities (`focusAreas`)
- [ ] Appeal target and GHS amounts for each example gift (`appeal`, editable in admin)
- [ ] Safeguarding policy to publish (commitments section)
- [ ] Reply-time wording (`replyTime`)
- [ ] Data retention periods (`privacy`), especially donation records (check with an accountant)
- [ ] Resend account, verified sending domain (`ENQUIRY_FROM`)
- [ ] Admin password, session secret, Upstash Redis and Vercel Blob connected

## Photos
- [ ] The four photos in `public/images/` are illustrative. Replace them, and the gallery seed, with the foundation's own photos (with consent, especially for children).

## VISUALS-PENDING
- `src/lib/site-config.ts` Education: uses `girl.jpg`; swap for the children-reading-under-a-tree photo.
- `src/lib/site-config.ts` Clean water: no photo; swap for the children-at-a-borehole photo. Panels in `src/components/FocusCard.tsx` and `src/app/(site)/programmes/page.tsx`.
- `src/components/HeroScrollVideo.tsx`: unused; adapt and use once the hero classroom keyframes and scroll video exist. Still contains template copy and asset paths.
