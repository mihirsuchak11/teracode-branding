# TeraCode marketing V2

The homepage says what TeraCode is for and shows one change moving from idea to shipped. It never mentions prices. Each product page explains one product and holds its price. Write short and plain: one idea a section, no train words such as stop or line. The five steps, their names and what is coming soon are in `src/content/marketing-products.ts`; `line.tsx` draws them. The homepage shares `public/teracode-line-1200x630.png`, Sandbox `public/teracode-sandbox-1200x630.png`, and Review, Pricing and Compare `public/teracode-og-1200x630.png`. Update the image when its headline changes.

The Review page and `/pricing` share `TeamPricing` and the same layout. Their source for price and billing status is `src/content/pricing.ts`. The default build shows Review with billing closed. Only a build with `NEXT_PUBLIC_BILLING_OPEN=true` offers Team through the app and mentions the free pull requests, on every page that talks about cost.

## Design

V2 uses Geist Sans and the Clean style from [AffectUI](https://www.affectui.com/). The color, spacing and size overrides are in `homepage.module.css`. The original layout is preserved on the `codex/pricing-page` branch at `ae344d5`.

The five Clean components under `src/components/ui` are from the AffectUI registry. Three small React integration changes keep them compatible with this project's lint rules. The button sets its ready attribute after mounting. Number Input and Segmented Control sync their event handler references after React commits the render. Keep these changes in mind for registry updates.

The header renders Button, which provides the Clean button styles for the sign-in links. Those links retain native anchor behavior. The number field checks step limits against the draft so the minus button works immediately after typing. The seat calculator previews the amount while typing and uses the number field's committed value on blur, Enter or a step.

## Assets

The floral backgrounds in `public/brand/home` are our own. `scripts/paint-flowers.py` paints them from seeds and colours and reads no picture, so nobody else’s rights apply. It needs Python with `numpy` and `opencv-python-headless`: run `python scripts/paint-flowers.py <folder> [name...]`, then save the PNG files as WebP.

The Reviews image is a TeraCode screen captured in a seeded verify-web workspace with example names and pull requests. The payment and export examples are fictional. Keep them separate from live review data and customer results.

## Proof and comparison

The comparison rows, their sources and the date they were read are in `src/content/proof.ts`. Read the sources again before changing a row. `reviewPrices` shows our price as zero, which is only true while billing is closed, so the chart leaves the page when billing opens. `sandboxPrices` holds while the pilot is free. Publish a number about ourselves only after we measured it in the released product. The Security page describes how the app works, so check it whenever reviews, storage or GitHub permissions change.

## Review page

The Products menu and footer use `src/content/marketing-products.ts`. Review opens one page at `/products/review`. Its sample and its short start section have stable IDs `#sample-review` and `#getting-started`. Both sets of old URLs redirect to these anchors. New pages need an entry in `src/app/sitemap.ts`. Pages about retired products redirect to the homepage in `next.config.ts`.

The checkout is a local illustration of an already completed review. Selecting a revision resets the replay to its final result. To check it, replay checkout, simulate a timeout and retry payment. The original PR should produce two charges, the fixed revision one, and the main branch one throughout. The start section copies only its example PR description.

## Sandbox pilot

The homepage, Products menu and footer link to `/products/sandbox`. The pilot is free and its page says so; change `SandboxPricing` before anyone is charged. Old `/sandbox` links redirect there. Access requests open an email draft. The dashboard link opens the Sandbox area of the app. The CSV example is fictional. No code runs on the marketing site.

Check the pilot limits and REST endpoints against `FIRECRACKER.md` and `API.md` in `teracode-sandbox` when the controller changes. Keep Sandbox separate from Review pricing in both copy and structured data.
