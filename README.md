# Al Kawkab Al Massi Doors — Website

A responsive, static business website built with HTML5, CSS3 and vanilla JavaScript. It is ready for GitHub Pages with the custom domain `alkawkabalmassidoors.com`.

**Official contact details used throughout the site**

- Email: `shahryarrafaqat87@gmail.com`
- WhatsApp: `+971 58 236 0038`
- WhatsApp link: `https://wa.me/971582360038`
- Currency: AED
- Language: English
- Target market: United Arab Emirates

No other email address, phone number or business location is used.

---

## 1. Project structure

```text
alkawkab-al-massi-doors/
├── index.html                  Home page
├── about.html                  About Us page
├── doors.html                  Eight-product catalogue
├── contact.html                Contact page and inquiry form
│
├── css/
│   ├── style.css               Core design system and components
│   └── responsive.css          Breakpoints and mobile navigation
│
├── js/
│   ├── products.js             SINGLE SOURCE for products, prices and WhatsApp text
│   ├── main.js                 Navigation, product cards, detail dialog, general links
│   └── contact.js             Form validation and WhatsApp/email hand-off
│
├── assets/
│   ├── logo/
│   │   ├── al-kawkab-al-massi-logo.jpg   Full official logo (header/footer)
│   │   └── logo-emblem.jpg               Cropped emblem (favicon source)
│   ├── icons/
│   │   └── apple-touch-icon.png
│   └── images/doors/           The eight original product photographs
│
├── favicon.ico                 Generated from the original logo emblem
├── CNAME                       Custom-domain file for GitHub Pages
├── robots.txt
├── sitemap.xml
├── QA_TEST_REPORT.md           Full QA results, bugs and limitations
├── qa-results.json             Machine-readable automated test log
└── README.md                   This file
```

---

## 2. Run the website locally

No build step, package manager or server-side code is required.

### Option A — Python (recommended)

```bash
cd alkawkab-al-massi-doors
python3 -m http.server 8080
```

Then open <http://localhost:8080> in your browser.

### Option B — Node.js

```bash
cd alkawkab-al-massi-doors
npx serve .
```

Open the local address shown in the terminal.

> Opening `index.html` directly by double-clicking may work, but a local server is recommended so that all paths behave the same way as they will on GitHub Pages.

---

## 3. Replace the company logo

The current files were created from your uploaded `logo.jpeg` without redesigning it.

1. Keep the original logo's proportions. Do not stretch it.
2. Replace `assets/logo/al-kawkab-al-massi-logo.jpg` with your new full logo (square image recommended).
3. If you want to change the favicon:
   - Crop only the emblem from the logo.
   - Save a square PNG/JPG.
   - Export a `.ico` file as `favicon.ico`.
   - Optionally update `assets/icons/apple-touch-icon.png` (180 × 180 px).
4. Check the header at desktop and mobile widths. The logo is intentionally displayed at different sizes on scroll; adjust `.brand img` in `css/style.css` and `css/responsive.css` only if necessary.

---

## 4. Replace product photographs

Recommended filenames are already in use:

| File | Product |
|---|---|
| `assets/images/doors/cast-aluminum-door.jpg` | Cast Aluminum Door |
| `assets/images/doors/wpc-simple-door.jpg` | WPC Doors (Simple) |
| `assets/images/doors/wpc-long-sheet-door.jpg` | WPC Doors (Long Sheet Both Sides) |
| `assets/images/doors/simple-aluminum-door.jpg` | Simple Aluminum Door |
| `assets/images/doors/folding-door.jpg` | Folding Door |
| `assets/images/doors/hidden-door.jpg` | Hidden Door |
| `assets/images/doors/sliding-single-door.jpg` | Sliding Door Single |
| `assets/images/doors/sliding-double-door.jpg` | Sliding Door Double |

**To replace a photo:** keep the same filename and overwrite the file, or change the `image` path in `js/products.js` if you use a different filename.

Image tips:

- Use JPEG for photographs.
- Aim for roughly 900–1600 px on the longest side.
- Keep file sizes under about 250 KB per photo where possible.
- Do not add stock photos or AI-generated doors.
- If a new photo needs different cropping, update `object-position` in `css/style.css` for `.product-card__media img`.

---

## 5. Update product names

Open `js/products.js`. Each product has a `name` field:

```js
{
  id: 'cast-aluminum-door',
  name: 'Cast Aluminum Door',
  ...
}
```

Change the text inside the quotes. The name automatically updates on:

- The homepage featured cards
- The full catalogue
- The product detail dialog
- The WhatsApp messages
- The contact form dropdown

If you rename a WhatsApp message manually, see section 9.

---

## 6. Update prices

In `js/products.js`, edit the `price` and `priceNote` fields:

```js
price: 'AED 1,200',
priceNote: 'per square meter',
```

Leave `priceNote` as an empty string (`''`) for products that are not priced per square meter. Only the **Cast Aluminum Door** currently has `per square meter` in its price label.

The hero caption on `index.html` also shows the cast-aluminum price, so update that line too if the price changes:

```html
<span class="hero__caption">Cast Aluminum Door · AED 1,200 per square meter</span>
```

Do not add installation fees, discounts or calculated totals unless you have approved pricing rules.

---

## 7. Update contact information

### Email

The official email is `shahryarrafaqat87@gmail.com`. It appears in:

- `index.html`, `about.html`, `doors.html`, `contact.html` — footer and contact sections
- `contact.html` — email buttons
- `js/contact.js` — the `BUSINESS_EMAIL` constant used by the prepared email option

If the email ever changes, update **all** of these places. Every email link must start with `mailto:`.

### WhatsApp number

The number is `971582360038` and appears in:

- `js/products.js` — `WHATSAPP_NUMBER`
- All four HTML pages — header, footer and call-to-action links
- `contact.html` — contact card and prepared-message button

Use the international format **without** `+`, spaces or brackets in `https://wa.me/...` links. Display the readable form `+971 58 236 0038` to visitors.

### Business name / domain

These appear in page titles, meta tags, the logo alt text, structured data, `CNAME`, `robots.txt`, `sitemap.xml` and `QA_TEST_REPORT.md`.

---

## 8. Update WhatsApp messages

All product-specific messages live in `js/products.js`:

```js
inquiryMessage: 'Hello, I am interested in your ...',
quoteMessage: 'Hello, I would like to request a quote for the ...'
```

The URL builder is also in that file:

```js
function buildWhatsAppUrl(message) {
  return WHATSAPP_BASE_URL + '?text=' + encodeURIComponent(message);
}
```

`encodeURIComponent` correctly encodes spaces, brackets, ampersands and other special characters. Do not hard-code encoded URLs.

The general WhatsApp message used by header/footer buttons is in `js/main.js` under `setupGeneralLinks`.

---

## 9. How the contact form works

1. The visitor fills in all five fields.
2. JavaScript validates the fields and shows inline errors if anything is missing or the email is invalid.
3. On success, the form **prepares** an inquiry and displays it for review.
4. The visitor chooses one of:
   - **Send via WhatsApp** — opens the prefilled message in WhatsApp / WhatsApp Web.
   - **Send via Email** — opens their email app with the official address.
   - **Copy Message** — copies the text for manual sending.

Nothing is stored in a database or sent automatically. The page never shows a false “message received” confirmation.

---

## 10. Upload the project to GitHub

1. Create a GitHub account if you do not have one.
2. Create a new public repository, for example `alkawkabalmassidoors`.
3. On your computer, unzip/extract this project folder.
4. In a terminal, run:

```bash
cd alkawkab-al-massi-doors
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/alkawkabalmassidoors.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your real GitHub username.

You can also upload the files through the GitHub web interface: **Add file → Upload files**. Make sure the folder structure is preserved and that all files are at the repository root, not inside an extra nested folder.

---

## 11. Enable GitHub Pages

1. In your repository, open **Settings**.
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/ (root)**
4. Click **Save**.
5. Wait a few minutes, then confirm GitHub shows a published site URL.

The included `CNAME` file tells GitHub Pages to use `alkawkabalmassidoors.com`.

---

## 12. Connect the custom domain safely

### Before changing DNS

1. Log in to your domain registrar / DNS provider.
2. **Take a screenshot or export of all existing DNS records.**
3. Pay special attention to:
   - `MX` records (email routing)
   - `SPF` (often a TXT record)
   - `DKIM` (often TXT/CNAME records)
   - `DMARC` (`_dmarc` TXT record)
   - Any other TXT records used by your email provider
4. **Do not delete, replace or overwrite any email-related records.** Only website-related A/AAAA/CNAME records should be changed.

### Apex domain records

For `alkawkabalmassidoors.com` (the apex/root domain), add these records:

| Type | Name / Host | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

If your DNS provider supports ALIAS/ANAME, it may allow an ALIAS/ANAME record pointing to `YOUR-USERNAME.github.io` instead of the IP addresses. Use one method, not conflicting records.

Optional: if you also want `www.alkawkabalmassidoors.com` to work, add:

| Type | Name / Host | Value |
|---|---|---|
| CNAME | `www` | `YOUR-USERNAME.github.io` |

Do not place a CNAME on the apex `@` if you are using A records there.

### In GitHub

1. Go to **Settings → Pages → Custom domain**.
2. Type `alkawkabalmassidoors.com`.
3. Click **Save**.
4. GitHub may ask you to verify the domain. Follow the verification instructions shown in your repository settings.

### Verify DNS

DNS changes can take from a few minutes to 48 hours. Check with:

```bash
dig alkawkabalmassidoors.com +noall +answer -t A
```

The result should show the GitHub Pages IP addresses listed above. Also open the domain in a private/incognito browser window and confirm the website loads.

**Important:** This project is prepared for deployment but has not been deployed by the developer. Do not consider the site live until GitHub Pages and domain verification are complete.

---

## 13. Enable HTTPS

1. Confirm DNS is correct and the custom domain loads over HTTP.
2. In GitHub, open **Settings → Pages**.
3. Under **HTTPS**, tick **Enforce HTTPS**.
4. Wait for GitHub to issue a certificate. A check mark appears next to the custom domain when ready.
5. Open `https://alkawkabalmassidoors.com` and check that the browser shows a secure lock icon.

Extra A/AAAA/ALIAS/ANAME records on the `@` host, or extra CNAME records, can prevent certificate generation. Remove only conflicting **website** records — never email records.

---

## 14. QA and test results

See [`QA_TEST_REPORT.md`](QA_TEST_REPORT.md) for:

- Functional, form, negative, responsive, browser, SEO and deployment tests
- Actual pass/fail results
- Bugs found and fixed
- Lighthouse scores
- Remaining limitations

---

## 15. Remaining limitations

- Only one sliding-door photograph was supplied. The same image is currently used for **Sliding Door Single** and **Sliding Door Double**. Replace `assets/images/doors/sliding-single-door.jpg` when a dedicated photo is available.
- `WPC with sheet.jfif` was intentionally not used, according to the approved photo mapping.
- The cast-aluminium photo was cropped only to remove the phone status bar and social-media interface; the door itself was not altered.
- The contact form is a transparent hand-off, not a server-side email service.
- The site has not been deployed or DNS-verified by the developer.
- No physical business address, showroom location, warranty, certification or company history is stated because none was supplied.
