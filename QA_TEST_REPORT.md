# QA Test Report — Al Kawkab Al Massi Doors

**Report date:** 2026-11-26  
**Project version:** Initial production build  
**Test environment:** Local static server at `http://127.0.0.1:8080`, Playwright with Chromium 159.0.8154.6 and Firefox 159, Lighthouse 12.8.2 (mobile emulation).

## Summary

- **182 automated checks executed:** 182 PASS, 0 FAIL.
- **Master test cases:** 45 listed below — 41 PASS, 4 NOT TESTED.
- **Browsers actually executed:** Chromium (Chrome engine) and Firefox.
- **Not executed:** branded Google Chrome, Microsoft Edge, live GitHub Pages deployment, manual screen-reader/hover review.
- **Full machine-readable log:** `qa-results.json`.

## Master test results

| Test ID | Test Area | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-001 | Navigation | Click Home / verify logo and Home link | index.html opens with Home marked active | PASS — executed in Chromium and Firefox; correct href and active state verified |
| TC-002 | Navigation | Click About Us | about.html opens with About Us active | PASS — executed in Chromium and Firefox |
| TC-003 | Navigation | Click Our Doors | doors.html opens with Our Doors active | PASS — executed in Chromium and Firefox |
| TC-004 | Navigation | Click Contact Us | contact.html opens with Contact Us active | PASS — executed in Chromium and Firefox |
| TC-005 | Navigation | Click logo from a subpage | Returns to index.html | PASS — logo href checked in browser on all pages |
| TC-006 | Navigation | Footer links | Home, About Us, Our Doors and Contact Us links present and correct | PASS — verified in Chromium and Firefox |
| TC-007 | Responsive | Open mobile menu at 375px | Menu visible, aria-expanded=true | PASS after BUG-002 fix |
| TC-008 | Responsive | Escape / link click closes mobile menu | Menu hidden and correct page opens | PASS — executed in Chromium and Firefox |
| TC-009 | Home | Hero headline, text and two CTAs | Correct content and links to doors.html / contact.html | PASS — static and browser verification |
| TC-010 | Home | Featured products | Four cards with View Details and Request a Quote | PASS — executed in Chromium and Firefox |
| TC-011 | Products | Product catalogue count | Eight product cards render | PASS — executed in Chromium and Firefox |
| TC-012 | Products | All names and prices | All eight names and AED prices match the supplied list | PASS — executed in Chromium and Firefox |
| TC-013 | Products | Cast Aluminum pricing label | AED 1,200 per square meter; no other product has per-square-meter label | PASS — executed in Chromium and Firefox |
| TC-014 | Images | All eight product photos load | 8/8 loaded, 8/8 with non-empty alt text | PASS after BUG-001 fix; lazy-load scroll included in test |
| TC-015 | Products | View Details button | Accessible product dialog opens/closes with correct content | PASS — executed in Chromium and Firefox |
| TC-016 | Products | Request a Quote buttons | All eight open encoded WhatsApp quote links | PASS — executed in Chromium and Firefox |
| TC-017 | WhatsApp | Product-specific inquiry messages | All eight messages contain the correct product name and base URL | PASS — executed in Chromium and Firefox |
| TC-018 | WhatsApp | Real click on product inquiry link | Popup URL is https://wa.me/971582360038?text=... with encoded product name | PASS — click executed with a local WhatsApp stub in both browsers |
| TC-019 | Contact | Displayed email | shahryarrafaqat87@gmail.com shown on contact page and footer | PASS — executed in Chromium and Firefox |
| TC-020 | Contact | Email button | mailto:shahryarrafaqat87@gmail.com | PASS — executed in Chromium and Firefox |
| TC-021 | Contact | WhatsApp button | Uses https://wa.me/971582360038 with prefilled general message | PASS — executed in Chromium and Firefox |
| TC-022 | Forms | Door Category dropdown | Placeholder plus all eight supplied categories | PASS — executed in Chromium and Firefox |
| TC-023 | Forms | Empty submission | Five field errors; result panel stays hidden | PASS — executed in Chromium and Firefox |
| TC-024 | Forms | Invalid email format | Email-specific validation error shown | PASS — executed in Chromium and Firefox |
| TC-025 | Forms | Missing name | Name error shown | PASS — executed in Chromium and Firefox |
| TC-026 | Forms | Missing phone number | Phone error shown | PASS — executed in Chromium and Firefox |
| TC-027 | Forms | Missing category | Category error shown | PASS — executed in Chromium and Firefox |
| TC-028 | Forms | Empty message | Message error shown | PASS — executed in Chromium and Firefox |
| TC-029 | Forms | Very long message | Counter limits message to 1200 / 1200 characters | PASS — executed in Chromium and Firefox |
| TC-030 | Forms | Special characters | Text preserved exactly in review panel and URL-encoded in WhatsApp link | PASS — executed in Chromium and Firefox |
| TC-031 | Forms | Prepared inquiry hand-off | WhatsApp link and official mailto link generated | PASS — executed in Chromium and Firefox |
| TC-032 | Forms | No fake success message | Status explicitly states nothing has been sent yet | PASS — executed in Chromium and Firefox |
| TC-033 | Responsive | 320/375/425/768/1024/1366/1920px on all four pages | No horizontal scrolling (scrollWidth <= viewport) | PASS — 56 viewport/page checks across both browsers |
| TC-034 | Browser console | No console or page errors | No errors after BUG-001 fix | PASS — Chromium and Firefox |
| TC-035 | Network | No failed local requests | All assets returned HTTP 200 | PASS — Chromium, Firefox and server logs |
| TC-036 | SEO | Titles, descriptions, canonical, Open Graph, favicon | Present and unique on four pages | PASS — static validation and Lighthouse SEO 100 on all pages |
| TC-037 | Deployment files | CNAME, robots.txt, sitemap.xml, favicon.ico | All served correctly with expected content | PASS — 4/4 checks |
| TC-038 | Performance | Lighthouse 12.8.2 mobile emulation | Scores as recorded below | PASS — measured; see Lighthouse section |
| TC-039 | Browser | Google Chrome (branded) | Full visual/functional run | NOT TESTED — not installed in environment; Chromium 159 was used instead |
| TC-040 | Browser | Microsoft Edge | Full visual/functional run | NOT TESTED — not installed in environment |
| TC-041 | Browser | Mozilla Firefox 159 | Full visual/functional run | PASS — 89 automated checks passed |
| TC-042 | Deployment | Live domain and GitHub Pages verification | Site live at https://alkawkabalmassidoors.com | NOT TESTED — deployment and DNS changes were not performed by the developer |
| TC-043 | Links | All internal links and local assets | No broken paths | PASS — static scan reported 0 issues and browser checks found no 404s |
| TC-044 | Accessibility | Keyboard focus visibility and full manual screen-reader review | Visible focus and correct announcements | NOT TESTED — automated accessibility score is 100, but manual keyboard/AT review was not performed |
| TC-045 | UI | Hover states across all browsers | Visual hover confirmation | NOT TESTED — hover styling exists in CSS but was not manually verified in a visible browser session |

## Required baseline tests (expanded)

| Test ID | Test Area | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-001 | Navigation | Click Home | Homepage opens | PASS — Home link and logo verified in both browsers |
| TC-002 | Products | Verify product catalogue | Eight products display | PASS — 8/8 in both browsers |
| TC-003 | Pricing | Verify product prices | Correct prices display | PASS — all 8 names/prices verified |
| TC-004 | WhatsApp | Click product inquiry | Correct product message opens | PASS — URL and real click verified |
| TC-005 | Contact | Click email link | Correct email opens | PASS — mailto link verified |
| TC-006 | Responsive | Open on mobile | Layout displays correctly | PASS — 320–1920px, no horizontal overflow |
| TC-007 | Forms | Submit invalid email | Validation appears | PASS — email error shown |
| TC-008 | Images | Verify product images | Correct images display | PASS — 8/8 load after BUG-001 fix |

## Bugs found and fixed

| Bug ID | Bug Title | Description | Steps to Reproduce | Expected Result | Actual Result | Severity | Affected Page/Component | Fix Applied | Retest Result |
|---|---|---|---|---|---|---|---|---|---|
| BUG-001 | Missing sliding-double product image | Asset optimisation accidentally renamed `sliding-double-door.jpg` to `sliding-single-door.jpg` instead of copying it. One product image returned HTTP 404. | Open `doors.html`; observe 7 loaded images and a 404 for `sliding-double-door.jpg`. | All eight product images load. | 7 images loaded; one 404. | Medium | doors.html / assets/images/doors | Restored the file by copying the supplied sliding image to both expected filenames. | PASS — 8/8 images load in Chromium and Firefox. |
| BUG-002 | Mobile menu briefly hidden after opening at 375px | A 0.2s `visibility` transition delayed the computed visibility of the mobile menu after clicking the toggle. | Set viewport to 375px and click the hamburger button; check menu immediately. | Menu visible immediately with aria-expanded=true. | Menu became visible after roughly 50ms. | Low | css/responsive.css mobile navigation | Removed `visibility` from the transition; opacity/transform still animate. | PASS — immediate visibility confirmed in both browsers. |
| BUG-003 | Low text contrast on light sections | Gold eyebrow text and muted body text did not meet 4.5:1 contrast on cream/paper backgrounds. Lighthouse accessibility scored 95 on homepage initially. | Run Lighthouse on homepage; inspect color-contrast audit. | Contrast ratio >= 4.5:1. | Eyebrow contrast 2.12:1; muted text borderline. | Medium | Homepage and light sections globally | Changed light-background eyebrows to dark gold and darkened muted text to `#5a615f`. | PASS — accessibility 100 on all four pages. |
| BUG-004 | Low contrast step numbers on About page | `01/02/03` labels used light gold on white cards (2.3:1). | Run Lighthouse on `about.html`. | Contrast ratio >= 4.5:1. | 2.3:1. | Low | about.html / .approach-item .feature__index | Applied dark gold to step labels on light cards. | PASS — about.html accessibility 100. |
| BUG-005 | Low contrast WhatsApp Inquiry button on catalogue cards | Outline button used cream text on a white card (1.09:1). | Run Lighthouse on `doors.html`. | Contrast ratio >= 4.5:1. | 1.09:1. | Medium | doors.html product cards | Switched product WhatsApp buttons to the dark-outline variant. | PASS — doors.html accessibility 100. |

## Lighthouse results (measured)

Tool: Lighthouse 12.8.2, default mobile emulation (412 × 823, simulated throttling).

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Home (index.html) | 99 | 100 | 100 | 100 |
| About Us | 100 | 100 | 100 | 100 |
| Our Doors | 97 | 100 | 100 | 100 |
| Contact Us | 100 | 100 | 100 | 100 |

Homepage core metrics: FCP 0.9 s · LCP 2.3 s · TBT 0 ms · CLS 0 · Speed Index 0.9 s.

The 90+ target was met on every measured category and page.


## Known limitations

- Only one sliding photograph was supplied; the same image is used for Sliding Door Single and Sliding Door Double. This is disclosed in the README and product alt text.
- `WPC with sheet.jfif` was intentionally unused per the approved mapping.
- Branded Google Chrome and Microsoft Edge were not installed, so those exact browsers were not tested. Chromium (Chrome engine) and Firefox were executed.
- Live deployment, DNS propagation and HTTPS certificate issuance were not performed or verified.
- Keyboard focus and screen-reader behaviour were not manually reviewed; Lighthouse accessibility is 100, which is an automated result only.
- Hover appearance was not manually verified in a visible browser.
- The contact form does not send automatically; it prepares a message for the visitor to send via WhatsApp or email.


## Appendix — all automated checks

IDs prefixed `CH` were executed in Chromium, `FF` in Firefox, and `DEP` against the local deployment files.

| Test ID | Test Area | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| CH-LOAD-index.html | Loading | Load index.html | HTTP 200 | HTTP 200 | PASS |
| CH-LOAD-about.html | Loading | Load about.html | HTTP 200 | HTTP 200 | PASS |
| CH-LOAD-doors.html | Loading | Load doors.html | HTTP 200 | HTTP 200 | PASS |
| CH-LOAD-contact.html | Loading | Load contact.html | HTTP 200 | HTTP 200 | PASS |
| CH-CONSOLE | Browser console | No console/page errors on all four pages | No errors | No errors | PASS |
| CH-NETWORK | Network | No failed local requests on all four pages | No failed requests | No failed requests | PASS |
| CH-NAV-Home | Navigation | Navigation link Home | index.html | index.html | PASS |
| CH-NAV-About Us | Navigation | Navigation link About Us | about.html | about.html | PASS |
| CH-NAV-Our Doors | Navigation | Navigation link Our Doors | doors.html | doors.html | PASS |
| CH-NAV-Contact Us | Navigation | Navigation link Contact Us | contact.html | contact.html | PASS |
| CH-LOGO-HREF | Navigation | Logo returns to homepage | index.html | index.html | PASS |
| CH-NAV-CLICK | Navigation | Click Our Doors navigation | doors.html loaded | http://127.0.0.1:8080/doors.html | PASS |
| CH-CURRENT | Navigation | Active page marked with aria-current | Our Doors | OUR DOORS | PASS |
| CH-FOOTER-LINKS | Navigation | Footer contains all four page links | Home, About, Doors, Contact present | index.html, about.html, doors.html, contact.html | PASS |
| CH-PRODUCT-COUNT | Products | Product catalogue displays eight products | 8 | 8 | PASS |
| CH-PROD-1 | Products | Product 1 name and price | Cast Aluminum Door / AED 1,200 per square meter | Cast Aluminum Door / AED 1,200 per square meter | PASS |
| CH-PROD-2 | Products | Product 2 name and price | WPC Doors (Simple) / AED 1,200 | WPC Doors (Simple) / AED 1,200 | PASS |
| CH-PROD-3 | Products | Product 3 name and price | WPC Doors (Long Sheet Both Sides) / AED 1,300 | WPC Doors (Long Sheet Both Sides) / AED 1,300 | PASS |
| CH-PROD-4 | Products | Product 4 name and price | Simple Aluminum Door / AED 900 | Simple Aluminum Door / AED 900 | PASS |
| CH-PROD-5 | Products | Product 5 name and price | Folding Door / AED 1,800 | Folding Door / AED 1,800 | PASS |
| CH-PROD-6 | Products | Product 6 name and price | Hidden Door / AED 2,500 | Hidden Door / AED 2,500 | PASS |
| CH-PROD-7 | Products | Product 7 name and price | Sliding Door Single / AED 1,800 | Sliding Door Single / AED 1,800 | PASS |
| CH-PROD-8 | Products | Product 8 name and price | Sliding Door Double / AED 3,000 | Sliding Door Double / AED 3,000 | PASS |
| CH-PROD-IMAGES | Images | All eight product images load with meaningful alt text | 8 loaded with alt | 8 loaded, 8 with alt | PASS |
| CH-WA-1 | WhatsApp | Product 1 inquiry message names the product | Contains Cast Aluminum Door | Hello, I am interested in your Cast Aluminum Door. Please share more details and quotation information. | PASS |
| CH-QUOTE-1 | Products | Product 1 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| CH-WA-2 | WhatsApp | Product 2 inquiry message names the product | Contains WPC Doors (Simple) | Hello, I am interested in your WPC Doors (Simple). Please share more details and quotation information. | PASS |
| CH-QUOTE-2 | Products | Product 2 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| CH-WA-3 | WhatsApp | Product 3 inquiry message names the product | Contains WPC Doors (Long Sheet Both Sides) | Hello, I am interested in your WPC Doors (Long Sheet Both Sides). Please share more details and quotation information. | PASS |
| CH-QUOTE-3 | Products | Product 3 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| CH-WA-4 | WhatsApp | Product 4 inquiry message names the product | Contains Simple Aluminum Door | Hello, I am interested in your Simple Aluminum Door. Please share more details and quotation information. | PASS |
| CH-QUOTE-4 | Products | Product 4 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| CH-WA-5 | WhatsApp | Product 5 inquiry message names the product | Contains Folding Door | Hello, I am interested in your Folding Door. Please share more details and quotation information. | PASS |
| CH-QUOTE-5 | Products | Product 5 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| CH-WA-6 | WhatsApp | Product 6 inquiry message names the product | Contains Hidden Door | Hello, I am interested in your Hidden Door. Please share more details and quotation information. | PASS |
| CH-QUOTE-6 | Products | Product 6 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| CH-WA-7 | WhatsApp | Product 7 inquiry message names the product | Contains Sliding Door Single | Hello, I am interested in your Sliding Door Single. Please share more details and quotation information. | PASS |
| CH-QUOTE-7 | Products | Product 7 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| CH-WA-8 | WhatsApp | Product 8 inquiry message names the product | Contains Sliding Door Double | Hello, I am interested in your Sliding Door Double. Please share more details and quotation information. | PASS |
| CH-QUOTE-8 | Products | Product 8 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| CH-DIALOG-OPEN | Products | View Details opens product dialog | Dialog visible with correct title | True / Cast Aluminum Door | PASS |
| CH-DIALOG-CLOSE | Products | Dialog close button works | Dialog hidden | False | PASS |
| CH-WA-CLICK | WhatsApp | Clicking product inquiry opens correct WhatsApp URL | https://wa.me/971582360038?text=...Cast Aluminum Door... | https://wa.me/971582360038?text=Hello%2C%20I%20am%20interested%20in%20your%20Cast%20Aluminum%20Door.%20Please%20share%20 | PASS |
| CH-FEATURED | Home | Homepage featured products render | 4 cards with details and quote buttons | 4 | PASS |
| CH-EMAIL-LINK | Contact | Email button uses official email | mailto:shahryarrafaqat87@gmail.com | mailto:shahryarrafaqat87@gmail.com | PASS |
| CH-WA-LINK | Contact | WhatsApp button uses supplied number | https://wa.me/971582360038 | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like%20to%20discuss%20my%20door%20requirements.%20Please%20share%20more%20information. | PASS |
| CH-DROPDOWN | Forms | Door Category dropdown contains all eight categories | 8 categories + placeholder | 9 options | PASS |
| CH-FORM-EMPTY | Forms | Empty submission shows required-field errors | 5 errors, result hidden | 5 errors, hidden=True | PASS |
| CH-FORM-EMAIL | Forms | Invalid email is rejected | Email error shown | Please enter a valid email address. | PASS |
| CH-FORM-MISSING-full-name | Forms | Missing full-name is rejected | Field-specific error shown | Please enter your full name. | PASS |
| CH-FORM-MISSING-phone-number | Forms | Missing phone-number is rejected | Field-specific error shown | Please enter your phone number. | PASS |
| CH-FORM-MISSING-door-category | Forms | Missing door-category is rejected | Field-specific error shown | Please choose a door category. | PASS |
| CH-FORM-MISSING-message | Forms | Missing message is rejected | Field-specific error shown | Please enter your message. | PASS |
| CH-FORM-LONG | Forms | Very long message is limited | 1200 / 1200 | 1200 / 1200 | PASS |
| CH-FORM-SPECIAL | Forms | Special characters preserved in prepared message | Exact text in preview | True | PASS |
| CH-FORM-RESULT | Forms | Prepared inquiry offers WhatsApp and email hand-off | Both links correct, no fake success | wa=True, mail=True, status=Your inquiry is ready. Open it in WhatsApp or your email app | PASS |
| CH-FORM-ENCODE | Forms | WhatsApp inquiry URL is URL-encoded | Encoded text with % tokens | https://wa.me/971582360038?text=Hello%2C%20my%20name%20is%20Ahmed%20Khan.%0AI%20would%20li | PASS |
| CH-MOBILE-INIT | Responsive | Mobile navigation initially closed | Hidden / aria-expanded=false | False / false | PASS |
| CH-MOBILE-OPEN | Responsive | Mobile navigation opens | Visible / aria-expanded=true | True / true | PASS |
| CH-MOBILE-ESC | Responsive | Escape closes mobile navigation | Hidden / aria-expanded=false | False / false | PASS |
| CH-MOBILE-LINK | Responsive | Mobile menu link navigates and closes menu | about.html loaded, menu closed | http://127.0.0.1:8080/about.html, False | PASS |
| CH-RESP-320-index.html | Responsive | index.html at 320px has no horizontal overflow | scrollWidth <= 320 | 320 | PASS |
| CH-RESP-320-about.html | Responsive | about.html at 320px has no horizontal overflow | scrollWidth <= 320 | 320 | PASS |
| CH-RESP-320-doors.html | Responsive | doors.html at 320px has no horizontal overflow | scrollWidth <= 320 | 320 | PASS |
| CH-RESP-320-contact.html | Responsive | contact.html at 320px has no horizontal overflow | scrollWidth <= 320 | 320 | PASS |
| CH-RESP-375-index.html | Responsive | index.html at 375px has no horizontal overflow | scrollWidth <= 375 | 375 | PASS |
| CH-RESP-375-about.html | Responsive | about.html at 375px has no horizontal overflow | scrollWidth <= 375 | 375 | PASS |
| CH-RESP-375-doors.html | Responsive | doors.html at 375px has no horizontal overflow | scrollWidth <= 375 | 375 | PASS |
| CH-RESP-375-contact.html | Responsive | contact.html at 375px has no horizontal overflow | scrollWidth <= 375 | 375 | PASS |
| CH-RESP-425-index.html | Responsive | index.html at 425px has no horizontal overflow | scrollWidth <= 425 | 425 | PASS |
| CH-RESP-425-about.html | Responsive | about.html at 425px has no horizontal overflow | scrollWidth <= 425 | 425 | PASS |
| CH-RESP-425-doors.html | Responsive | doors.html at 425px has no horizontal overflow | scrollWidth <= 425 | 425 | PASS |
| CH-RESP-425-contact.html | Responsive | contact.html at 425px has no horizontal overflow | scrollWidth <= 425 | 425 | PASS |
| CH-RESP-768-index.html | Responsive | index.html at 768px has no horizontal overflow | scrollWidth <= 768 | 768 | PASS |
| CH-RESP-768-about.html | Responsive | about.html at 768px has no horizontal overflow | scrollWidth <= 768 | 768 | PASS |
| CH-RESP-768-doors.html | Responsive | doors.html at 768px has no horizontal overflow | scrollWidth <= 768 | 768 | PASS |
| CH-RESP-768-contact.html | Responsive | contact.html at 768px has no horizontal overflow | scrollWidth <= 768 | 768 | PASS |
| CH-RESP-1024-index.html | Responsive | index.html at 1024px has no horizontal overflow | scrollWidth <= 1024 | 1024 | PASS |
| CH-RESP-1024-about.html | Responsive | about.html at 1024px has no horizontal overflow | scrollWidth <= 1024 | 1024 | PASS |
| CH-RESP-1024-doors.html | Responsive | doors.html at 1024px has no horizontal overflow | scrollWidth <= 1024 | 1024 | PASS |
| CH-RESP-1024-contact.html | Responsive | contact.html at 1024px has no horizontal overflow | scrollWidth <= 1024 | 1024 | PASS |
| CH-RESP-1366-index.html | Responsive | index.html at 1366px has no horizontal overflow | scrollWidth <= 1366 | 1366 | PASS |
| CH-RESP-1366-about.html | Responsive | about.html at 1366px has no horizontal overflow | scrollWidth <= 1366 | 1366 | PASS |
| CH-RESP-1366-doors.html | Responsive | doors.html at 1366px has no horizontal overflow | scrollWidth <= 1366 | 1366 | PASS |
| CH-RESP-1366-contact.html | Responsive | contact.html at 1366px has no horizontal overflow | scrollWidth <= 1366 | 1366 | PASS |
| CH-RESP-1920-index.html | Responsive | index.html at 1920px has no horizontal overflow | scrollWidth <= 1920 | 1920 | PASS |
| CH-RESP-1920-about.html | Responsive | about.html at 1920px has no horizontal overflow | scrollWidth <= 1920 | 1920 | PASS |
| CH-RESP-1920-doors.html | Responsive | doors.html at 1920px has no horizontal overflow | scrollWidth <= 1920 | 1920 | PASS |
| CH-RESP-1920-contact.html | Responsive | contact.html at 1920px has no horizontal overflow | scrollWidth <= 1920 | 1920 | PASS |
| FF-LOAD-index.html | Loading | Load index.html | HTTP 200 | HTTP 200 | PASS |
| FF-LOAD-about.html | Loading | Load about.html | HTTP 200 | HTTP 200 | PASS |
| FF-LOAD-doors.html | Loading | Load doors.html | HTTP 200 | HTTP 200 | PASS |
| FF-LOAD-contact.html | Loading | Load contact.html | HTTP 200 | HTTP 200 | PASS |
| FF-CONSOLE | Browser console | No console/page errors on all four pages | No errors | No errors | PASS |
| FF-NETWORK | Network | No failed local requests on all four pages | No failed requests | No failed requests | PASS |
| FF-NAV-Home | Navigation | Navigation link Home | index.html | index.html | PASS |
| FF-NAV-About Us | Navigation | Navigation link About Us | about.html | about.html | PASS |
| FF-NAV-Our Doors | Navigation | Navigation link Our Doors | doors.html | doors.html | PASS |
| FF-NAV-Contact Us | Navigation | Navigation link Contact Us | contact.html | contact.html | PASS |
| FF-LOGO-HREF | Navigation | Logo returns to homepage | index.html | index.html | PASS |
| FF-NAV-CLICK | Navigation | Click Our Doors navigation | doors.html loaded | http://127.0.0.1:8080/doors.html | PASS |
| FF-CURRENT | Navigation | Active page marked with aria-current | Our Doors | OUR DOORS | PASS |
| FF-FOOTER-LINKS | Navigation | Footer contains all four page links | Home, About, Doors, Contact present | index.html, about.html, doors.html, contact.html | PASS |
| FF-PRODUCT-COUNT | Products | Product catalogue displays eight products | 8 | 8 | PASS |
| FF-PROD-1 | Products | Product 1 name and price | Cast Aluminum Door / AED 1,200 per square meter | Cast Aluminum Door / AED 1,200 per square meter | PASS |
| FF-PROD-2 | Products | Product 2 name and price | WPC Doors (Simple) / AED 1,200 | WPC Doors (Simple) / AED 1,200 | PASS |
| FF-PROD-3 | Products | Product 3 name and price | WPC Doors (Long Sheet Both Sides) / AED 1,300 | WPC Doors (Long Sheet Both Sides) / AED 1,300 | PASS |
| FF-PROD-4 | Products | Product 4 name and price | Simple Aluminum Door / AED 900 | Simple Aluminum Door / AED 900 | PASS |
| FF-PROD-5 | Products | Product 5 name and price | Folding Door / AED 1,800 | Folding Door / AED 1,800 | PASS |
| FF-PROD-6 | Products | Product 6 name and price | Hidden Door / AED 2,500 | Hidden Door / AED 2,500 | PASS |
| FF-PROD-7 | Products | Product 7 name and price | Sliding Door Single / AED 1,800 | Sliding Door Single / AED 1,800 | PASS |
| FF-PROD-8 | Products | Product 8 name and price | Sliding Door Double / AED 3,000 | Sliding Door Double / AED 3,000 | PASS |
| FF-PROD-IMAGES | Images | All eight product images load with meaningful alt text | 8 loaded with alt | 8 loaded, 8 with alt | PASS |
| FF-WA-1 | WhatsApp | Product 1 inquiry message names the product | Contains Cast Aluminum Door | Hello, I am interested in your Cast Aluminum Door. Please share more details and quotation information. | PASS |
| FF-QUOTE-1 | Products | Product 1 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| FF-WA-2 | WhatsApp | Product 2 inquiry message names the product | Contains WPC Doors (Simple) | Hello, I am interested in your WPC Doors (Simple). Please share more details and quotation information. | PASS |
| FF-QUOTE-2 | Products | Product 2 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| FF-WA-3 | WhatsApp | Product 3 inquiry message names the product | Contains WPC Doors (Long Sheet Both Sides) | Hello, I am interested in your WPC Doors (Long Sheet Both Sides). Please share more details and quotation information. | PASS |
| FF-QUOTE-3 | Products | Product 3 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| FF-WA-4 | WhatsApp | Product 4 inquiry message names the product | Contains Simple Aluminum Door | Hello, I am interested in your Simple Aluminum Door. Please share more details and quotation information. | PASS |
| FF-QUOTE-4 | Products | Product 4 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| FF-WA-5 | WhatsApp | Product 5 inquiry message names the product | Contains Folding Door | Hello, I am interested in your Folding Door. Please share more details and quotation information. | PASS |
| FF-QUOTE-5 | Products | Product 5 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| FF-WA-6 | WhatsApp | Product 6 inquiry message names the product | Contains Hidden Door | Hello, I am interested in your Hidden Door. Please share more details and quotation information. | PASS |
| FF-QUOTE-6 | Products | Product 6 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| FF-WA-7 | WhatsApp | Product 7 inquiry message names the product | Contains Sliding Door Single | Hello, I am interested in your Sliding Door Single. Please share more details and quotation information. | PASS |
| FF-QUOTE-7 | Products | Product 7 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| FF-WA-8 | WhatsApp | Product 8 inquiry message names the product | Contains Sliding Door Double | Hello, I am interested in your Sliding Door Double. Please share more details and quotation information. | PASS |
| FF-QUOTE-8 | Products | Product 8 Request a Quote link | Encoded WhatsApp quote link | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like% | PASS |
| FF-DIALOG-OPEN | Products | View Details opens product dialog | Dialog visible with correct title | True / Cast Aluminum Door | PASS |
| FF-DIALOG-CLOSE | Products | Dialog close button works | Dialog hidden | False | PASS |
| FF-WA-CLICK | WhatsApp | Clicking product inquiry opens correct WhatsApp URL | https://wa.me/971582360038?text=...Cast Aluminum Door... | https://wa.me/971582360038?text=Hello%2C%20I%20am%20interested%20in%20your%20Cast%20Aluminum%20Door.%20Please%20share%20 | PASS |
| FF-FEATURED | Home | Homepage featured products render | 4 cards with details and quote buttons | 4 | PASS |
| FF-EMAIL-LINK | Contact | Email button uses official email | mailto:shahryarrafaqat87@gmail.com | mailto:shahryarrafaqat87@gmail.com | PASS |
| FF-WA-LINK | Contact | WhatsApp button uses supplied number | https://wa.me/971582360038 | https://wa.me/971582360038?text=Hello%2C%20I%20would%20like%20to%20discuss%20my%20door%20requirements.%20Please%20share%20more%20information. | PASS |
| FF-DROPDOWN | Forms | Door Category dropdown contains all eight categories | 8 categories + placeholder | 9 options | PASS |
| FF-FORM-EMPTY | Forms | Empty submission shows required-field errors | 5 errors, result hidden | 5 errors, hidden=True | PASS |
| FF-FORM-EMAIL | Forms | Invalid email is rejected | Email error shown | Please enter a valid email address. | PASS |
| FF-FORM-MISSING-full-name | Forms | Missing full-name is rejected | Field-specific error shown | Please enter your full name. | PASS |
| FF-FORM-MISSING-phone-number | Forms | Missing phone-number is rejected | Field-specific error shown | Please enter your phone number. | PASS |
| FF-FORM-MISSING-door-category | Forms | Missing door-category is rejected | Field-specific error shown | Please choose a door category. | PASS |
| FF-FORM-MISSING-message | Forms | Missing message is rejected | Field-specific error shown | Please enter your message. | PASS |
| FF-FORM-LONG | Forms | Very long message is limited | 1200 / 1200 | 1200 / 1200 | PASS |
| FF-FORM-SPECIAL | Forms | Special characters preserved in prepared message | Exact text in preview | True | PASS |
| FF-FORM-RESULT | Forms | Prepared inquiry offers WhatsApp and email hand-off | Both links correct, no fake success | wa=True, mail=True, status=Your inquiry is ready. Open it in WhatsApp or your email app | PASS |
| FF-FORM-ENCODE | Forms | WhatsApp inquiry URL is URL-encoded | Encoded text with % tokens | https://wa.me/971582360038?text=Hello%2C%20my%20name%20is%20Ahmed%20Khan.%0AI%20would%20li | PASS |
| FF-MOBILE-INIT | Responsive | Mobile navigation initially closed | Hidden / aria-expanded=false | False / false | PASS |
| FF-MOBILE-OPEN | Responsive | Mobile navigation opens | Visible / aria-expanded=true | True / true | PASS |
| FF-MOBILE-ESC | Responsive | Escape closes mobile navigation | Hidden / aria-expanded=false | False / false | PASS |
| FF-MOBILE-LINK | Responsive | Mobile menu link navigates and closes menu | about.html loaded, menu closed | http://127.0.0.1:8080/about.html, False | PASS |
| FF-RESP-320-index.html | Responsive | index.html at 320px has no horizontal overflow | scrollWidth <= 320 | 320 | PASS |
| FF-RESP-320-about.html | Responsive | about.html at 320px has no horizontal overflow | scrollWidth <= 320 | 320 | PASS |
| FF-RESP-320-doors.html | Responsive | doors.html at 320px has no horizontal overflow | scrollWidth <= 320 | 320 | PASS |
| FF-RESP-320-contact.html | Responsive | contact.html at 320px has no horizontal overflow | scrollWidth <= 320 | 320 | PASS |
| FF-RESP-375-index.html | Responsive | index.html at 375px has no horizontal overflow | scrollWidth <= 375 | 375 | PASS |
| FF-RESP-375-about.html | Responsive | about.html at 375px has no horizontal overflow | scrollWidth <= 375 | 375 | PASS |
| FF-RESP-375-doors.html | Responsive | doors.html at 375px has no horizontal overflow | scrollWidth <= 375 | 375 | PASS |
| FF-RESP-375-contact.html | Responsive | contact.html at 375px has no horizontal overflow | scrollWidth <= 375 | 375 | PASS |
| FF-RESP-425-index.html | Responsive | index.html at 425px has no horizontal overflow | scrollWidth <= 425 | 425 | PASS |
| FF-RESP-425-about.html | Responsive | about.html at 425px has no horizontal overflow | scrollWidth <= 425 | 425 | PASS |
| FF-RESP-425-doors.html | Responsive | doors.html at 425px has no horizontal overflow | scrollWidth <= 425 | 425 | PASS |
| FF-RESP-425-contact.html | Responsive | contact.html at 425px has no horizontal overflow | scrollWidth <= 425 | 425 | PASS |
| FF-RESP-768-index.html | Responsive | index.html at 768px has no horizontal overflow | scrollWidth <= 768 | 768 | PASS |
| FF-RESP-768-about.html | Responsive | about.html at 768px has no horizontal overflow | scrollWidth <= 768 | 768 | PASS |
| FF-RESP-768-doors.html | Responsive | doors.html at 768px has no horizontal overflow | scrollWidth <= 768 | 768 | PASS |
| FF-RESP-768-contact.html | Responsive | contact.html at 768px has no horizontal overflow | scrollWidth <= 768 | 768 | PASS |
| FF-RESP-1024-index.html | Responsive | index.html at 1024px has no horizontal overflow | scrollWidth <= 1024 | 1024 | PASS |
| FF-RESP-1024-about.html | Responsive | about.html at 1024px has no horizontal overflow | scrollWidth <= 1024 | 1024 | PASS |
| FF-RESP-1024-doors.html | Responsive | doors.html at 1024px has no horizontal overflow | scrollWidth <= 1024 | 1024 | PASS |
| FF-RESP-1024-contact.html | Responsive | contact.html at 1024px has no horizontal overflow | scrollWidth <= 1024 | 1024 | PASS |
| FF-RESP-1366-index.html | Responsive | index.html at 1366px has no horizontal overflow | scrollWidth <= 1366 | 1366 | PASS |
| FF-RESP-1366-about.html | Responsive | about.html at 1366px has no horizontal overflow | scrollWidth <= 1366 | 1366 | PASS |
| FF-RESP-1366-doors.html | Responsive | doors.html at 1366px has no horizontal overflow | scrollWidth <= 1366 | 1366 | PASS |
| FF-RESP-1366-contact.html | Responsive | contact.html at 1366px has no horizontal overflow | scrollWidth <= 1366 | 1366 | PASS |
| FF-RESP-1920-index.html | Responsive | index.html at 1920px has no horizontal overflow | scrollWidth <= 1920 | 1920 | PASS |
| FF-RESP-1920-about.html | Responsive | about.html at 1920px has no horizontal overflow | scrollWidth <= 1920 | 1920 | PASS |
| FF-RESP-1920-doors.html | Responsive | doors.html at 1920px has no horizontal overflow | scrollWidth <= 1920 | 1920 | PASS |
| FF-RESP-1920-contact.html | Responsive | contact.html at 1920px has no horizontal overflow | scrollWidth <= 1920 | 1920 | PASS |
| DEP-CNAME | Deployment | /CNAME served correctly | HTTP 200 with expected content | HTTP 200 | PASS |
| DEP-ROBOTS | Deployment | /robots.txt served correctly | HTTP 200 with expected content | HTTP 200 | PASS |
| DEP-SITEMAP | Deployment | /sitemap.xml served correctly | HTTP 200 with expected content | HTTP 200 | PASS |
| DEP-FAVICON | Deployment | /favicon.ico served correctly | HTTP 200 with expected content | HTTP 200 | PASS |
