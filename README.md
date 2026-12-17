# House of Kings Creations website

The public website for House of Kings Creations, with two sides:

- **Bespoke** (`/bespoke`): weddings, suits and tuxedos, traditional, women and corporate, plus How it works.
- **Ready-to-Wear** (`/ready-to-wear`): Ìrìn, HOK RTW SS'26, with prices, sizes and a size guide.
- Also: Stories, About, Contact and FAQ pages.

## Where the content comes from

Products, photos and categories come from the existing admin at
`https://houseofkingscreations.com/admin` (Payload CMS), through its public API.
Add or change a product there and it shows here within about 5 minutes.

- A product in the **Ready-to-Wear** category shows on the RTW side; everything else shows on the Bespoke side.
- Prices: write a £ amount in the product's Badge or Description (for example `Ìrìn · £120`).
  RTW pieces without one show "From £100"; Bespoke pieces show "Price on request".

Contact details and page wording live in `lib/site.ts`.

## Run it

```
npm install
npm run build
npm start
```

Settings (optional):

- `CMS_URL`: the admin's address. Defaults to `https://houseofkingscreations.com`.
- `SITE_URL`: this site's public address, used for links and the sitemap.
- `MOCK=1`: use sample data instead of the live admin (for testing only).
