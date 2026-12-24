# Natural Proportion Studio

Build a single-page responsive landing site for a medical aesthetic clinic using React, Tailwind CSS, and Lucide icons. Minimal components, no extra auth/database/routing.

Theme & Typography:
- Colors: bg #FAF8F5, surface #F2ECE4, text #1C1917, accent #9A7B56, border #E5DDD2.
- Fonts: Cormorant Garamond (headings) + Plus Jakarta Sans (body).

Sections (5 only, no modals, no carousels):
1. Sticky header: Clinic name, links (#services, #process, #faq), "Book" CTA scrolling to #book.
2. Hero: Headline "Precision Aesthetics. Natural Proportions.", 1-line subcopy on physician-led care, 2 buttons ("Book Consultation", "Services"), 3 short trust badges.
3. Services (#services): Filter pills (All, Injectables, Skin & Pigment, Laser & Minor, Weight Support) filtering a single Treatments[] array rendered into 3-col cards (title, 1-line summary, downtime tag):
   - Injectables: Botox (fine lines & forehead), Dermal fillers (chin, lip, liquid rhinoplasty), Thread lifts, Lipo injections.
   - Skin & Pigment: Hydrafacial, Microneedling, Chemical peels, Cosmelan, PRP therapy, HIFU tightening, Melasma/scar care.
   - Laser & Minor: Carbon laser peel, CO2 fractional resurfacing, Permanent hair reduction, Tattoo removal, Mole/skin tag removal.
   - Weight Support: Medically guided weight management with progress tracking.
4. Process (#process): 4 numbered steps (Consult, Custom Plan, Procedure, Aftercare).
5. FAQ & Booking (#faq, #book): 5-item <details>/<summary> accordion + form (Name, Phone, Service select, Notes, consent checkbox) with a single submit button that POSTs JSON via fetch() to WHATSAPP_WEBHOOK_URL (env/config placeholder, no wa.me link, no new tab), disables while sending, and shows inline confirmation or error state. Footer includes a 1-line results/medical disclaimer.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://natural-proportion-studio.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4a426a5c-9a2e-4a95-a737-f2883c03c731).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
