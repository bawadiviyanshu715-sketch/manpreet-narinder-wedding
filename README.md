# Manpreet Kaur & Narinder Dass — Wedding Invitation

Local English-language Punjabi wedding invitation preview built for Manpreet Kaur’s family to review before sharing.

## Highlights

- **Faceless Cover & Event Imagery:** Uses the family-provided ceremonial hands-and-flame cover photo inside the sandstone arch alongside dedicated faceless event still-life imagery for **Sukhmani Sahib Paath**, **Haldi**, **Jaago**, and **Wedding Day**.
- **Interactive Scratch-to-Reveal Keepsake Seals:** Guests can scratch away four antique-gold foil seals (or tap/use **Reveal All Seals**) to uncover the wedding dates, four gatherings, venues, and a note from the Bawa family.
- **From the Bawa Family Sanctuary:** Arched royal-wine hospitality letter with an illuminated drop cap and an interactive **Light a Blessing Diya** ceremonial lamp.
- **Interactive Schedule & Venues:** Day filter tabs (`All Days`, `24 Jan · Sun`, `25 Jan · Mon`, `26 Jan · Tue`), anchor-linked venue cards, **Get Directions** Google Maps links, one-tap **Copy Address** buttons, and **Save Dates to Calendar (.ics)** download.

## Tech Stack

- **Vite + React + TypeScript** (static frontend, zero backend dependencies)
- **Plain CSS** with custom properties (`src/styles/invitation.css`)
- **Self-hosted fonts** via `@fontsource/cormorant-garamond` and `@fontsource/inter`
- **Icons** via `lucide-react` (individual imports only)

## Run Commands

```sh
# Install dependencies
npm install

# Start local development server
npm run dev

# Run linter
npm run lint

# Type-check and build production bundle
npm run build

# Preview production build locally
npm run preview
```

## Editing Wedding Data

All invitation copy, scratch-off seal text, Bawa family message, dates, event times, venues, Google Maps links, family host names, and optional sections live in a single typed file:

- `src/data/wedding.ts`

### Key sections in `src/data/wedding.ts`

- **`cover`**: Host eyebrow, invitation copy, welcome line, CTA labels, and `mediaMode` (`'uploaded-couple-hands' | 'sample-portrait' | 'couple-photo' | 'arch-monogram'`).
- **`scratchSection`**: Editable foil titles, revealed messages, and completion note for the four interactive scratch-to-reveal seals.
- **`bawaNote`**: Heartfelt invitation paragraphs and signature from the Bawa family.
- **`schedule.days`**: Dated schedule groups (`24`, `25`, and `26 January 2027`) with faceless event images. Leave `time: ''` while pending to display `"Time to be confirmed"`. For `Wedding Day`, update `subDetails` (`Guest Arrival` and `Ceremony` — replace `'Ceremony'` when the formal ceremony name is confirmed), and optionally populate `optionalBaraatTime` or `optionalMealTime`.
- **`venuesSection.venues`**: Single source of truth for `Bawa Family Home` and `Marigold Palace` addresses, optional `landmark`, and `mapsUrl`.
- **`family`**: Add `brideParents`, `additionalHosts`, and toggle `groomParents.approvedToDisplay` to `true` only once the family confirms inclusion and English spellings.
- **`optional`**: `contact`, `rsvp`, and `gallery` remain hidden (`enabled: false`) until approved details are added.

## Replacing the Cover Image

1. Save your optimized portrait in `public/images/`.
2. Update `cover.portrait` (or `cover.uploadedCoupleHands`) in `src/data/wedding.ts`.
3. Set `cover.mediaMode` to `'couple-photo'` (or `'uploaded-couple-hands'`).
4. To display an arch-only cover with the **`M & N`** monogram instead of a photograph, set `cover.mediaMode` to `'arch-monogram'`.

## Image Assets

- **Cover & Wedding Day detail (`public/images/couple-hands.*`, `public/images/event-wedding.*`):** Cropped from the couple-hands ceremonial photograph supplied by the family.
- **Event detail images (`public/images/event-paath.*`, `event-haldi.*`, `event-jaago.*`):** Custom-generated faceless editorial still-life images created for this preview.
- **Alternative stock portrait (`public/images/couple-portrait.*`):** *"Indian bride and groom pose in traditional wedding attire"* by **Royal Photography** (https://unsplash.com/photos/indian-bride-and-groom-pose-in-traditional-wedding-attire-Bh9JISb3ycQ), Unsplash License (https://unsplash.com/license), available by setting `cover.mediaMode = 'sample-portrait'`.
