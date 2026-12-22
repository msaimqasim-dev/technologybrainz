# Technology Brainz homepage sources

## Agency material

- [Homepage](https://technologybrainz.com/): service areas, the three featured project titles, disciplines and years, 12+ years of experience, 80+ professionals and 98% satisfaction specifically across design, development and marketing projects. The showreel and galleries use the published designs, not made-up client stories.
- [About](https://technologybrainz.com/about.html): since 2012, the three process stages, 170+ clients worldwide, 1.7k completed projects and the 4.9 client review score. No attributable client quotations were found. The client feedback section uses aggregate figures only.
- [Services](https://technologybrainz.com/services.html) and [AI automation](https://technologybrainz.com/ai_automation.html): capabilities and workflow descriptions, edited for length.
- [Contact](https://technologybrainz.com/contact.html): email, telephone and social links. The call to action is a direct email link with a copy option, not a form submission.
- [Official logo](https://technologybrainz.com/assets/imgs/logo/TB-Logo-PNG%201.png): the blue and gold monogram is cropped for the header, footer and favicon. The adjacent wordmark is live text.
- [Portfolio](https://technologybrainz.com/portfolio.html) and [About](https://technologybrainz.com/about.html): monochrome marks extracted or traced from the displayed artwork. Each mark opens its source design. These are identified as brands in the work, not quotes or claims of endorsement.

The E-commerce Growth Platform and Creative Brand Identity use portfolio images 1 and 2 with the corresponding homepage laptop mockups. The SEO Lead Generation Website uses the homepage desktop/mobile mockup. Somerville, PIXILA and EATnaked use portfolio images 9, 6 and 2. Nexa and Elevate use the About page images 3 and 6. The reel also includes portfolio images 3 and 5.

## Stock and original imagery

Photos and footage were sourced from [Pexels](https://www.pexels.com/license/) and optimized for local delivery. Studio photographs illustrate activities; they are not presented as named employees or reviewers.

- Editorial imagery: [Jesutobiloba Precious](https://www.pexels.com/photo/15571645/), [Abubakar Mamman](https://www.pexels.com/photo/38502220/), [Orkhan Sweden](https://www.pexels.com/photo/37664806/), [Ricardo Oliveira](https://www.pexels.com/photo/13850240/) and [Bllack Artist](https://www.pexels.com/photo/10516920/).
- Studio, services and process: [cottonbro studio](https://www.pexels.com/photo/6804073/), [Kaboompics](https://www.pexels.com/photo/8546590/), [Dan Davison](https://www.pexels.com/photo/41691717/), [Ketut Subiyanto](https://www.pexels.com/photo/4623501/), [Pavel Danilyuk](https://www.pexels.com/photo/7675029/), [Jakub Zerdzicki](https://www.pexels.com/photo/34212916/) and [fauxels](https://www.pexels.com/photo/3182782/).
- Showreel clips: Yan Krukau [studio](https://www.pexels.com/video/8836032/) and [color guide](https://www.pexels.com/video/8835702/), [Raddy](https://www.pexels.com/video/13522087/) and [Somogro Bangladesh](https://www.pexels.com/video/31050552/). The silent montage, kinetic titles and editing were created for this homepage.
- The gold knot, blue glass loop, music player, headphones, fragrance, typography book, car and shoe are custom AI-generated editorial illustrations, not additional portfolio projects.

## Section-specific motion references

The section update retains the original Technology Brainz type, colors, assets, content and section order.

The published interaction definitions and live scroll states were inspected at 1440 x 900, 820 x 1180 and 390 x 844 before this revision. Reference values below describe the source behavior; the implementation adjusts geometry for the existing fixed navbar and Technology Brainz content.

| Reference | Observed behavior | Technology Brainz adaptation |
| --- | --- | --- |
| [Algorix About](https://algorix-ttm.webflow.io/) | A 7:5 introductory grid. The fan scrubs from `40% bottom` to `bottom bottom`, with 0.8 s catch-up. The final 63% of the timeline scales the group to 0.8 and moves the outer pairs to 16 and 30 degrees. The reference hides the fan below its desktop breakpoint. | Five existing studio and design images fan on **entry**, then hold. Compact displays retain the pictures as a native, keyboard-operable image strip instead of a long pinned scene. |
| [Hyperframe Featured Projects](https://hyperframe-template.webflow.io/) | Sticky project wrappers, framed artwork over a blurred image field, 0.6 s entry, 0.3 s split-title reveal with 20 ms stagger, 0.4 s hover zoom. Outgoing wrappers fade and shrink to 0.6 while turning alternately +40 and -40 degrees, with 0.8 s scrub. Small screens drop the sticky rotation. | Real project images and metadata keep their full gallery actions. Exits are tied to the approaching card's position so a project remains legible before the handover. Tiny pre-blurred WebP fields replace a large runtime blur. |
| [Entadix Team](https://entadix-ttm.webflow.io/) | A 400 vh section with a sticky viewport, 30-degree spokes rotating from a shared left origin, linear 0.14-unit transitions spaced 0.18 units apart and 0.9 s scrub. The wheel hides on smaller screens; panel progression continues. | Five services use the same turn-and-hold rhythm in a shorter 3.4-screen track. Image dissolves and active descriptions share one index. Previous/next controls, direct spoke selection and keyboard access supplement natural scrolling. Short screens and reduced motion use manual, unpinned selection. |
| [Entadix Process](https://entadix-ttm.webflow.io/) | A 210 vh track. Diagonal, one-frame image translations, vertically rolled labels and synchronized text transitions occur at 0.50-0.60 and 0.72-0.82 of the entering-to-pinned-end timeline, with 0.9 s scrub. Phone layouts use document flow. | The three existing stages use these two transition windows. One active text panel avoids lingering superimposed copy. The positions can also be selected directly with previous/next controls. |
| [Vyaflow Client Stories](https://vyaflow.webflow.io/home-pages/home-v2) | Offset columns around a numbered vertical rail, not an autoplay carousel. The line fills with scroll; markers activate as it reaches their stops. The section reveal starts at `top 88%`; the phone layout removes the rail. | Two source-linked, agency-reported feedback figures. No invented quotation, reviewer profile, or stock-photo attribution. |
| [Oxygen Studio Footer](https://oxygen-studio.webflow.io/) | Footer columns enter at `top 85%` over 0.6 s with a 0.15 s stagger. Identical wordmark copies loop one width every 20 s with linear easing; the star turns 180 degrees every 3 s. | Edge-to-edge Technology Brainz lettering with a gold burst and an added scroll offset. The loop pauses offscreen, has a pause/resume control, and becomes one static wordmark for reduced motion. |

## Design and type

[Vansa](https://vansa-agency.webflow.io/) supplied the visual and motion reference. [BDO Grotesk](https://github.com/LCTipografi/BDO-Grotesk) is a locally hosted Latin subset of the variable font, with the SIL Open Font License in `public/fonts/OFL.txt`.
## About Us page additions (`/about`)

- **Copy, mission & vision, and principles:** Sourced verbatim or directly from published statements on [About](https://technologybrainz.com/about.html), [Home](https://technologybrainz.com/), [Services](https://technologybrainz.com/services.html), and [AI Automation](https://technologybrainz.com/ai_automation.html), plus the repository's existing published `process` and `services` descriptions in `src/content.ts`. The Mission statement uses the published homepage goal ("Our goal is to help businesses create better online experiences, attract the right audience, and grow with confidence."). The Vision statement uses the published About headline ("Building powerful digital solutions with a clear vision to help businesses grow better online.").
- **Company statistics:** The four counters on `/about` (`4.9` Client Reviews, `170+` Clients Worldwide, `1.7k` Completed Projects, `95%` Client Satisfaction) are the exact figures in the `info-area-page-about` block of `technologybrainz.com/about.html`, with a link back to that source. Why Technology Brainz additionally cites the published `12+` years of experience and `80+` professionals figures from the homepage and the three offices (`Pakistan`, `United Arab Emirates`, `United States of America`) from the site footer.
- **Team:** Individual `team.html` and `team-details.html` pages return HTTP 500 on `technologybrainz.com`, and `about.html` publishes team **departments and specialist roles** rather than named individual profiles. `/about` therefore presents the four published teams (`Strategy Team`, `Design Team`, `Development Team`, `Marketing Team` with their exact subtitles) and six specialist roles (`Website Design Experts`, `Web Developers`, `SEO Specialists`, `Marketing Strategists`, `Brand Creatives`, `E-commerce Experts`) without inventing personal names. All 10 team/role images were downloaded from `technologybrainz.com` and converted locally to optimized `.webp`:
  - `assets/imgs/gallery/Strategy Team.png`, `Design_Team.png`, `Development_Team.png`, `Marketing_Team.png`
  - `assets/imgs/team/Website_Design_Experts.png`, `Web_Developers.png`, `SEO_Specialists.png`, `Marketing_Strategists.png`, `Brand_Creatives.png`, `E-commerce_Experts.png`
- **Additional About imagery downloaded from the official site and optimized locally:**
  - `public/images/about/about2.webp` from `assets/imgs/gallery/about2.png`
  - `public/images/about/about5.webp` from `assets/imgs/gallery/about5.png`
- Remaining photos and graphics (`discovery.webp`, `development.webp`, `design.webp`, `studio.webp`, `branding.webp`, `launch.webp`, `reviews.webp`, `work/ecommerce.webp`, `reel/glass.webp`, Contact rim and Footer) reuse the repository's existing local assets.

## Services page additions (`/services`)

- **Copy, headings, descriptions, process steps and FAQs:** Follow the approved Services brief verbatim and are consistent with the published services on [Services](https://technologybrainz.com/services.html) (Branding, UI-UX Design, Development and SEO capability lists), [AI Automation](https://technologybrainz.com/ai_automation.html), and the repository's published service copy in `src/content.ts`. No projects, statistics, testimonials or guaranteed results are invented.
- **Service detail destinations:** Each of the seven services links to `/services/<slug>` (`wordpress-development`, `ai-automation`, `e-commerce`, `digital-marketing`, `seo`, `social-media-marketing`, `web-development`), matching the agency's published service page names (`wordpress-development.html`, `ai_automation.html`, `E_commerce.html`, `digital_marketing.html`, `seo.html`, `social_media_marketing.html`, `web-development.html`). Until the detail pages are built, these routes render an on-brand placeholder shell (`src/services/ServicePlaceholder.tsx`) with the service name and links back to `/services`.
- **Selected Work:** Reuses the repository's three published projects from `src/content.ts` (`E-commerce Growth Platform`, `Creative Brand Identity`, `SEO Lead Generation Website`) with their existing `public/images/work/` artwork.
- **Imagery:** All photos reuse the repository's existing local assets (`public/images/`), including the official About gallery artwork (`about5.webp`, `about2.webp`, `team/marketing-team.webp`) downloaded from `technologybrainz.com` in the About phase.

## Service detail pages (`/services/<slug>`)

- **Architecture:** One centralized typed data file (`src/services/services.ts`) drives the single reusable `ServiceDetailTemplate` component for all seven service detail routes: `wordpress-development`, `ai-automation`, `e-commerce`, `digital-marketing`, `seo`, `social-media-marketing`, and `web-development`. No duplicated page components.
- **Copy:** Every page's hero, introduction, capability descriptions, four process stages, benefits, FAQs and related services follow the approved service briefs and were validated against published offerings on [Services](https://technologybrainz.com/services.html) and the individual service pages on `technologybrainz.com` (`wordpress-development.html`, `ai_automation.html`, `E_commerce.html`, `digital_marketing.html`, `seo.html`, `social_media_marketing.html`, `web_development.html`). No projects, statistics, testimonials or ranking guarantees are invented.
- **Imagery:** All service, capability, related-service and portfolio imagery reuses existing local `public/images/` assets (including official `technologybrainz.com` gallery artwork downloaded in the About phase and the published project images).
- **SEO & routing:** Unique `<title>`, meta description, canonical URL, and Open Graph metadata are generated from each service object. Legacy `.html` service URLs normalize to their clean `/services/<slug>` route. Unknown slugs show a `404` view with `noindex`; `public/404.html` is included for static hosts that serve a dedicated 404 document (Vite preview's SPA fallback serves `index.html` with HTTP 200, since `vite.config.ts` is frozen).

## Portfolio page (`/portfolio`) and project detail pages (`/portfolio/<slug>`)

- **Architecture:** One centralized typed data file (`src/portfolio/projects.ts`) drives both the Portfolio listing page (`PortfolioPage.tsx`) and the single reusable `ProjectDetailTemplate.tsx`. No duplicated page components.
- **Projects:** Four projects are published on technologybrainz.com: `E-commerce Growth Platform` (Website Development, 2025), `Creative Brand Identity` (Branding Solutions, 2025), `SEO Lead Generation Website` (SEO Services, 2025) and `Social Media Campaign Design` (Digital Marketing, 2025). Project names, disciplines and years are exactly as published.
- **No invented claims:** Client names are not published for these projects, so the `client` field is omitted and that fact block is not rendered. Challenge, approach and outcome sections only carry editorial descriptions of the work shown — no invented metrics, performance figures, achievements or results. The outcome section lists deliverables only.
- **Categories:** Filters use the disciplines published by the agency (Web Development, E-commerce, Branding & UI/UX, Digital Marketing, SEO). The E-commerce category currently returns no published project, so the page states that clearly instead of listing unrelated work.
- **Imagery:** Downloaded the 10 portfolio images from `technologybrainz.com/assets/imgs/project/` and optimized them to local `.webp` in `public/images/portfolio/` (project images use the published portfolio artwork 1, 2, 9 and 5 alongside the existing homepage mockups; the remaining artwork appears as the labelled "Brand artwork" grid, presented as brand work rather than named client projects).
- **SEO & routing:** `/portfolio` and `/portfolio/<slug>` routes with unique titles, meta descriptions, canonical URLs and Open Graph metadata. Unknown project slugs show the 404 view with `noindex`. The `/contact` route was added because service and project CTA buttons link to a contact page.

## Contact page (`/contact`)

- **Contact details** were verified against technologybrainz.com: `info@technologybrainz.com`, `+923051215151` (shown as `+92 305 1215151`), and the Instagram, LinkedIn and Facebook profiles linked from the site footer. Locations are the three countries listed by the agency (Pakistan, United Arab Emirates, United States of America). No office addresses, city imagery or maps are shown, because no verified office locations are published.
- **Form integration:** The form reuses the live site's existing handler. It sends a URL-encoded `POST` to the same-origin endpoint `/mail.php` with the original field names (`name`, `email`, `phone`, `company`, `Budget`, `solution`, `message`). Budget ranges match the live form. Service options come from `src/services/services.ts` (seven services plus "Other"). A success message is shown only when the endpoint returns a successful, non-HTML response. Server errors, timeouts, network failures, and HTML fallback or bot-challenge pages all show "Message not sent", along with a prefilled `mailto:` link and the phone number. `/mail.php` only exists on the technologybrainz.com host, so on any other host (including the local preview) submissions report "not sent".
- **Closing CTA:** Every page ends with the same section as the homepage ("Get in touch", "Let's build together."), from one component without per-page text.
- **Service preselection:** Service-detail CTAs link to `/contact?service=<slug>#contact-form`. The router now keeps query strings during client-side navigation.
- **Blog:** The rebuilt site has never included Blog links. A test checks for none on the Home, About, Services, Portfolio, and Contact pages.


## Stock photography (visual refinement)

All stock images are Pexels photographs downloaded from `https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg?w=1800` (all 41 downloads returned HTTP 200). They are free to use under the Pexels licence (https://www.pexels.com/license/). Every file is stored locally under `public/images/stock/<category>/` as WebP at three widths (`name.webp` up to 1600px, `name-1100.webp`, `name-560.webp`). Images are never upscaled. The manifest `src/media/stockManifest.ts` records the photo ID, source URL, download URL, local path, alt text, intrinsic size and object position for each image.

| Stock ID | Category | Local path (intrinsic size) | Source |
| --- | --- | --- | --- |
| 7495288 | agency | `/images/stock/agency/team-meeting-yellow-accents.webp` (1600x1060) | https://www.pexels.com/photo/7495288/ |
| 5466286 | agency | `/images/stock/agency/office-collaboration.webp` (1600x1067) | https://www.pexels.com/photo/5466286/ |
| 7674640 | agency | `/images/stock/agency/creative-team-dark-studio.webp` (1600x1068) | https://www.pexels.com/photo/7674640/ |
| 4623513 | agency | `/images/stock/agency/brainstorming-glass-board.webp` (1600x1065) | https://www.pexels.com/photo/4623513/ |
| 6476260 | agency | `/images/stock/agency/strategy-planning-overhead.webp` (1600x1068) | https://www.pexels.com/photo/6476260/ |
| 6424590 | development | `/images/stock/development/code-laptop-blue-light.webp` (1600x1067) | https://www.pexels.com/photo/6424590/ |
| 16129705 | development | `/images/stock/development/developers-dual-monitors.webp` (1200x1600) | https://www.pexels.com/photo/16129705/ |
| 5473301 | development | `/images/stock/development/dark-workspace-developer.webp` (1600x1067) | https://www.pexels.com/photo/5473301/ |
| 6804595 | development | `/images/stock/development/programmer-workstation.webp` (1600x1067) | https://www.pexels.com/photo/6804595/ |
| 37730211 | development | `/images/stock/development/server-rack-blue.webp` (1600x1065) | https://www.pexels.com/photo/37730211/ |
| 3803517 | development | `/images/stock/development/code-blue-digital-screen.webp` (1600x1065) | https://www.pexels.com/photo/3803517/ |
| 285814 | design | `/images/stock/design/laptop-monitors-design-work.webp` (1600x1067) | https://www.pexels.com/photo/285814/ |
| 38888656 | automation | `/images/stock/automation/kanban-workflow-dashboards.webp` (1600x1068) | https://www.pexels.com/photo/38888656/ |
| 38984817 | automation | `/images/stock/automation/business-workflow-monitoring.webp` (1600x1068) | https://www.pexels.com/photo/38984817/ |
| 4425112 | automation | `/images/stock/automation/professional-digital-interface.webp` (1600x1067) | https://www.pexels.com/photo/4425112/ |
| 7279698 | automation | `/images/stock/automation/hand-drawn-workflow-planning.webp` (1600x1067) | https://www.pexels.com/photo/7279698/ |
| 3861957 | marketing | `/images/stock/marketing/analytics-laptop-blue.webp` (1600x1068) | https://www.pexels.com/photo/3861957/ |
| 6120209 | marketing | `/images/stock/marketing/minimal-analytics-workspace.webp` (1067x1600) | https://www.pexels.com/photo/6120209/ |
| 7718663 | design | `/images/stock/design/blue-notebook-stationery.webp` (1600x1067) | https://www.pexels.com/photo/7718663/ |
| 7718702 | design | `/images/stock/design/blue-yellow-creative-desk.webp` (1067x1600) | https://www.pexels.com/photo/7718702/ |
| 37663437 | design | `/images/stock/design/creative-workspace-color-samples.webp` (1067x1600) | https://www.pexels.com/photo/37663437/ |
| 8545638 | design | `/images/stock/design/designers-color-review.webp` (1600x1067) | https://www.pexels.com/photo/8545638/ |
| 196644 | design | `/images/stock/design/ux-wireframe-sketches.webp` (1600x1067) | https://www.pexels.com/photo/196644/ |
| 36747234 | design | `/images/stock/design/ui-designer-desktop.webp` (1600x1280) | https://www.pexels.com/photo/36747234/ |
| 7289732 | ecommerce | `/images/stock/ecommerce/online-business-orders.webp` (1600x1067) | https://www.pexels.com/photo/7289732/ |
| 7679865 | ecommerce | `/images/stock/ecommerce/customer-browsing-online-shop.webp` (1067x1600) | https://www.pexels.com/photo/7679865/ |
| 7621352 | ecommerce | `/images/stock/ecommerce/laptop-online-storefront.webp` (1067x1600) | https://www.pexels.com/photo/7621352/ |
| 10330116 | ecommerce | `/images/stock/ecommerce/online-card-transaction.webp` (1600x1067) | https://www.pexels.com/photo/10330116/ |
| 6407773 | ecommerce | `/images/stock/ecommerce/customers-completing-purchase.webp` (1600x1068) | https://www.pexels.com/photo/6407773/ |
| 9900796 | ecommerce | `/images/stock/ecommerce/product-photography-studio.webp` (1600x1068) | https://www.pexels.com/photo/9900796/ |
| 669623 | marketing | `/images/stock/marketing/laptop-analytical-reports.webp` (1600x1060) | https://www.pexels.com/photo/669623/ |
| 5356215 | marketing | `/images/stock/marketing/sales-funnel-review.webp` (1600x1067) | https://www.pexels.com/photo/5356215/ |
| 6986455 | seo | `/images/stock/seo/laptop-search-results.webp` (1600x1067) | https://www.pexels.com/photo/6986455/ |
| 16368540 | seo | `/images/stock/seo/search-research-laptop.webp` (1200x1600) | https://www.pexels.com/photo/16368540/ |
| 33384205 | social | `/images/stock/social/smartphone-social-apps-yellow.webp` (1600x1200) | https://www.pexels.com/photo/33384205/ |
| 19996107 | social | `/images/stock/social/social-apps-smartphone.webp` (1200x1600) | https://www.pexels.com/photo/19996107/ |
| 16229745 | social | `/images/stock/social/social-apps-closeup.webp` (1600x965) | https://www.pexels.com/photo/16229745/ |
| 6458062 | social | `/images/stock/social/messaging-apps-blue-screen.webp` (1600x900) | https://www.pexels.com/photo/6458062/ |
| 7676488 | social | `/images/stock/social/content-creator-studio.webp` (1067x1600) | https://www.pexels.com/photo/7676488/ |
| 15713296 | social | `/images/stock/social/video-editor-dual-screens.webp` (1067x1600) | https://www.pexels.com/photo/15713296/ |
| 36713027 | social | `/images/stock/social/business-professional-smartphone.webp` (1600x900) | https://www.pexels.com/photo/36713027/ |

Photographs are illustrative. They are not photographs of Technology Brainz clients, staff or products. Team-department images and client-story imagery are stock photography and are described as such in alt text.

## Portfolio image corrections

- `project-seo`: the hero previously pointed to the portfolio artwork that shows Somerville. It now uses the SEO Lead Generation mockup (`/images/work/seo.webp`).
- `Social Media Campaign Design`: the artwork published under this title on technologybrainz.com could not be retrieved (HTTP 500), and the homepage card reuses the SEO artwork. The project is removed from the portfolio listing and detail pages until its own artwork is confirmed. The homepage Featured Work card is unchanged.
- Challenge, approach and outcome text, and invented deliverables, were removed from the four projects because they could not be verified. Gallery artwork is labelled as published Technology Brainz portfolio artwork without invented client or project names.

## About page

The hero uses the same structure and measurements as the Portfolio and Contact heroes. The staircase figures, scroll-driven value cube and stacking cards are based on the [Entadix About page](https://entadix-ttm.webflow.io/about-us); its published interaction settings were read for timing. No code, copy, images or fonts were taken from it. That page's awards section became the mission, vision and belief cards, because no awards are published for Technology Brainz.

- Hero and introduction photographs are one series by [Moe Magners](https://www.pexels.com/photo/7495292/): [7495106](https://www.pexels.com/photo/7495106/) (a small green light was retouched out), [7495292](https://www.pexels.com/photo/7495292/), [7495409](https://www.pexels.com/photo/7495409/) (cropped upright) and [7495111](https://www.pexels.com/photo/7495111/). They illustrate a team at work and are not presented as Technology Brainz employees.
- The round showreel button repeats the homepage badge and opens the same reel.
- Team tiles show each activity and are labelled by discipline. They are not presented as named employees: [Alena Shekhovtcova](https://www.pexels.com/photo/8067995/), [Mikhail Nilov](https://www.pexels.com/photo/6964161/), [Kaboompics](https://www.pexels.com/photo/7320421/), [Kaboompics](https://www.pexels.com/photo/5386428/), [Antoni Shkraba](https://www.pexels.com/photo/6322371/) and [Liza Summer](https://www.pexels.com/photo/6347525/).
- The 80+ people and three offices in the team grid are the figures already published on the site.
- Mission, vision and belief still lifes (`public/images/about/mission|vision|belief.webp`) are custom AI-generated illustrations based on the brand burst and colours.
- Brand descriptions state only what is visible in the published artwork.
