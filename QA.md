# Homepage section QA

## Run the production checks

1. Install dependencies with `npm ci`.
2. Install the test browser with `npx playwright install chromium` (use `--with-deps` on a Linux machine without browser libraries).
3. Run `npx tsc --noEmit` and `npm run build`.
4. Run `npx playwright test`. The configuration starts a preview of `dist/`, not the development server.

An existing Chromium binary can be selected with `PW_CHROMIUM_PATH`. Test failures retain a trace and screenshot in `test-results/`.

## Verified

- All 21 Playwright tests passed: seven journeys at desktop (1440 x 900), tablet (820 x 1180), and mobile (390 x 844) viewport sizes. Tablet and phone tests use touch emulation.
- Checked both directions of the dial and process sequences, keyboard navigation, gallery opening and dismissal, focus restoration, the About strip's last stop, footer pause/resume, deep links, and changing the OS motion preference while the page is open.
- Inspected section screenshots and sampled widths from 320 to 2560 pixels, including short landscape windows. No horizontal page overflow or clipped pinned content was detected in the tested layouts.
- The original navbar and hero screenshots were pixel-identical at 1440 x 900 and 390 x 844 with reduced motion enabled. The showreel and its poster are byte-identical. The client strip, results, contact and email components retain their original code, text and layout dimensions.
- Feedback links point to the agency's published review score and satisfaction figure. The redesign does not add quotes, customer names, or attributed portraits.
- Axe checks of the tested desktop, tablet, mobile and reduced-motion states found no violations. These are automated checks, not an accessibility certification.

## Performance

The final simulated mobile Lighthouse run against the local production preview scored **90 Performance**, **100 Accessibility**, **100 Best Practices**, and **100 SEO**. It measured 0 CLS, 1.2 s FCP, 2.6 s LCP, and approximately 379 KiB transferred on initial load. These are lab measurements, not production field data.

The motion code shares cached scene geometry, writes transforms and opacity without rendering React on every scroll tick, and stops its animation loop when settled. The footer animation pauses outside the viewport. Service pictures are fetched ahead of their section, and the three project backplates are pre-blurred WebP files totaling approximately 1 KiB.

See `SOURCES.md` for the reference timing study and content provenance.