# RVKS Website

Official website source code for **R V K S and Associates, Chartered Accountants** — a multi-office CA firm headquartered in Chennai, India.

| | |
|---|---|
| **Live domain** | [https://www.rvks.in](https://www.rvks.in) |
| **GitHub repository** | [https://github.com/iamsridharan/rvks-website](https://github.com/iamsridharan/rvks-website) |
| **Primary contact** | [assurance@rvks.in](mailto:assurance@rvks.in) |
| **Registered office phone** | 044-28150540 / 541 / 542 |

---

## Table of contents

1. [About the firm](#about-the-firm)
2. [What this repository contains](#what-this-repository-contains)
3. [Technology stack](#technology-stack)
4. [Project structure](#project-structure)
5. [Site map and pages](#site-map-and-pages)
6. [Navigation structure](#navigation-structure)
7. [Premium design layer (RVK customizations)](#premium-design-layer-rvk-customizations)
8. [Branch offices](#branch-offices)
9. [Contact forms and PHP backend](#contact-forms-and-php-backend)
10. [Third-party integrations](#third-party-integrations)
11. [SEO and discovery files](#seo-and-discovery-files)
12. [Local development](#local-development)
13. [Deployment](#deployment)
14. [Recent changes (May 2026)](#recent-changes-may-2026)
15. [Legacy and duplicate files](#legacy-and-duplicate-files)
16. [Git workflow](#git-workflow)
17. [Security notes](#security-notes)
18. [Copyright](#copyright)

---

## About the firm

**R V K S and Associates, Chartered Accountants** is an India-based firm of dedicated professionals providing a complete range of corporate solutions in audit, taxation, compliance, and accounting services to individuals and corporates.

- **Established:** 1999
- **Partners:** 14 (as reflected across main site pages)
- **Client base:** From small privately held corporations to large publicly held multinational organizations
- **Registered office:** T. Nagar, Chennai, Tamil Nadu

### Core service areas

| Service | Page |
|---|---|
| Audit and Assurance | `audit-and-assurance.html` |
| Taxation (direct & indirect) | `taxation.html` |
| Compliance (company law, labour, FEMA, etc.) | `compliance.html` |
| Business Facilitation Services | `business-services.html` |
| Cost of Quality | `cost-of-quality.html` |
| Insolvency & Bankruptcy (IBC) | `insolvency.html` |
| BFSI sector services | `bfsi.html` |

### Sector coverage

The **Sector** page (`sector.html`) highlights industry-specific expertise including Banking, Financial Services & Insurance (BFSI), infrastructure, manufacturing, and other verticals served by the firm.

---

## What this repository contains

This is a **static-first corporate website** built on the **YIT (Your Inspiration Themes) HTML5 multi-purpose template**, extended with custom **RVK premium styling** and interactive components added in 2026.

The repository includes:

- **22+ public HTML pages** for firm profile, services, team, contact, and sector content
- **Custom CSS/JS** for the premium redesign (`css/rvk-*`, `js/rvk-*`)
- **PHP contact and career forms** with PHPMailer and form validation
- **Image assets** (logos, team photos, service imagery, favicons)
- **Vendor PHP libraries** (PHPMailer, Gregwar Captcha, FormGuide PHPFormValidator)
- **Twitter feed integration** (legacy; requires API credentials)
- **Sitemap, robots.txt, and Google Search Console verification** files

> **Note:** The WordPress blog at `https://rvks.in/blog/` (or `/blogs/`) is hosted separately and is **not** part of this repository. Navigation links point to it externally.

---

## Technology stack

### Frontend

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Base theme | YIT responsive HTML5 template |
| CSS framework | Bootstrap 4 (`css/bootstrap.css`) |
| Theme CSS | `yit-style.css`, `yit-theme.css`, `yit-elements.css`, `yit-shortcodes.css`, `yit-responsive.css`, etc. |
| Custom premium CSS | `css/rvk-premium-chrome.css` + page-specific `rvk-*-premium.css` files |
| JavaScript | jQuery, Bootstrap JS, Slick slider, Flexslider, Swiper, and other YIT plugins |
| Custom JS | `js/rvk-premium-chrome.js`, `js/rvk-contact-map.js`, `js/rvk-business-visual.js`, etc. |
| Fonts | Google Fonts — Montserrat, Roboto |
| Icons | Font Awesome (bundled in YIT plugins) |
| Maps (Contact page) | [Leaflet](https://leafletjs.com/) 1.9.4 + OpenStreetMap tiles |

### Backend (forms only)

| Component | Purpose |
|---|---|
| PHP 7+ | Server-side form processing |
| PHPMailer | Email delivery from contact/career forms |
| FormGuide PHPFormValidator | Field validation |
| Gregwar Captcha | Optional CAPTCHA support |
| Composer autoload | `vendor/autoload.php` |

### Analytics & marketing

- **Google Analytics** — Universal Analytics property `UA-176749999-1` (embedded in main pages)
- **Collect CDN** — Chat/launcher widget (`CollectId: 5f2d354aaa00217b5da29798`)

### Source styles (optional rebuild)

SCSS source files live under `scss/` (e.g. `scss/yit-theme.scss`, partials under `scss/partials/`). The site serves compiled CSS from `css/`.

---

## Project structure

```
RVKS/
├── index.html                    # Home page
├── about-us.html                 # Firm profile
├── services.html                 # Services overview
├── contact-us.html               # Branch offices + interactive map
├── rvks-team.html                # Team listing
├── r-venkatakrishnan.html        # Individual partner profile
├── audit-and-assurance.html
├── taxation.html
├── compliance.html               # Premium redesign
├── business-services.html        # Premium redesign
├── cost-of-quality.html
├── insolvency.html
├── bfsi.html
├── sector.html
├── government-links.html
├── coming-soon.html
├── sitemap.html / sitemap.xml / ror.xml / robots.txt
│
├── css/                          # Stylesheets (YIT + RVK premium)
│   ├── bootstrap.css
│   ├── yit-*.css                 # Base theme
│   └── rvk-*-premium.css         # Custom premium layers
│
├── js/
│   ├── vendor/                   # jQuery, Bootstrap, Modernizr, etc.
│   ├── plugins/                  # Slick, Flexslider, particles, etc.
│   ├── yit-custom.js             # Theme customizations
│   └── rvk-*.js                  # RVK premium scripts
│
├── images/
│   ├── logo/                     # rvks-header-logo.png, rvks-white.png, etc.
│   ├── team/                     # Partner and team photos
│   ├── custom/                   # Hero banners, mission images
│   └── favicon/                  # Full favicon/manifest set
│
├── contact-form/                 # Contact form demos + career page
│   ├── career.php                # Careers page (linked from nav as career.php)
│   ├── contact.php               # Simple mail() contact handler
│   ├── contact-2.php / contact-3.php
│   └── PHPMailer-master/         # Bundled PHPMailer copy
│
├── src/                          # Advanced form handler
│   ├── index.php                 # Form endpoint entry
│   ├── FormHandler.php           # Validation + PHPMailer wrapper
│   └── ReCaptchaValidator.php    # Google reCAPTCHA support
│
├── vendor/                       # Composer dependencies
│   ├── phpmailer/phpmailer/
│   ├── gregwar/captcha/
│   └── FormGuide/PHPFormValidator/
│
├── twitter-feed/                 # Legacy Twitter widget (OAuth credentials required)
├── scss/                         # SCSS sources for theme
├── video/                        # Video assets
└── website-changes-log-27-may-2026.txt   # Human-readable change log
```

### Excluded from Git (`.gitignore`)

| Path | Reason |
|---|---|
| `cache/` | Server-side Joomla/RSFirewall cache artifacts |
| `bin/` | Server runtime binaries |
| `twitter-feed/cache/` | Generated Twitter API cache |
| `.DS_Store`, IDE folders | Local development noise |

---

## Site map and pages

### Primary public pages

| File | Title / purpose | Premium CSS |
|---|---|---|
| `index.html` | Home | `rvk-home-premium.css` |
| `about-us.html` | Profile, mission, approach | `rvk-about-premium.css` |
| `services.html` | Services overview | `rvk-services-sector-premium.css` |
| `audit-and-assurance.html` | Audit & Assurance detail | `rvk-service-premium.css` |
| `taxation.html` | Taxation services | — |
| `compliance.html` | Compliance services (redesigned) | `rvk-compliance-premium.css` |
| `business-services.html` | Business Facilitation (redesigned) | `rvk-business-premium.css` |
| `cost-of-quality.html` | Cost of Quality | `rvk-service-premium.css` |
| `insolvency.html` | Insolvency & Bankruptcy | `rvk-service-premium.css` |
| `bfsi.html` | BFSI sector | `rvk-service-premium.css` |
| `sector.html` | Sector overview | `rvk-services-sector-premium.css` |
| `rvks-team.html` | Team | `rvk-team-premium.css` |
| `r-venkatakrishnan.html` | Partner profile | — |
| `contact-us.html` | Contact + office map | `rvk-contact-premium.css` |
| `government-links.html` | Government resource links | — |
| `contact-form/career.php` | Careers (nav links to `career.php`) | — |
| `coming-soon.html` | Placeholder for social links | — |

### Utility / internal pages

| File | Purpose |
|---|---|
| `sitemap.html` | Human-readable HTML sitemap |
| `sitemap.xml` | XML sitemap for search engines |
| `ror.xml` | Resources of a Resource (ROR) sitemap |
| `robots.txt` | Crawler directives |
| `google81c095d84a225fed.html` | Google Search Console verification |
| `standard template.html` | Base page template for new pages |
| `team.html` | Older team page variant |
| `cc.html` | **Legacy** copy of compliance page |
| `bsc.html` | **Legacy** copy of business services page |

---

## Navigation structure

All main pages share a consistent header with:

**Top bar**
- Phone: `044-28150540`
- Email: `assurance@rvks.in`

**Main menu**

| Menu item | Destination |
|---|---|
| HOME | `index.html` |
| PROFILE | `about-us.html` |
| SERVICES ▾ | Dropdown: overview, audit, taxation, compliance, business facilitation, cost of quality |
| SECTOR | `sector.html` |
| TEAM | `rvks-team.html` |
| CAREER | `career.php` *(see note below)* |
| UPDATES ▾ | Blog, case laws, circulars, notifications (external), government links |
| CONTACT US | `contact-us.html` |

**Footer**
- Firm links, service links, social media (Facebook/Instagram → coming soon; Twitter, LinkedIn → live)
- Copyright and contact details

> **Career page path:** Navigation references `career.php` at the site root. The actual file in this repo is `contact-form/career.php`. On production, either symlink/copy `career.php` to the web root or update nav links to `contact-form/career.php`.

---

## Premium design layer (RVK customizations)

The 2026 redesign adds a shared **premium chrome** plus page-specific styling without replacing the underlying YIT theme.

### Shared across pages

| Asset | Role |
|---|---|
| `css/rvk-premium-chrome.css` | Header, top bar, navbar, footer styling |
| `js/rvk-premium-chrome.js` | Shared chrome interactions |
| `images/logo/rvks-header-logo.png` | Updated header logo |

### Page-specific assets

| Page | CSS | JS |
|---|---|---|
| Home | `rvk-home-premium.css` | — |
| About | `rvk-about-premium.css` | — |
| Services / Sector | `rvk-services-sector-premium.css` | — |
| Service detail pages | `rvk-service-premium.css` | — |
| Compliance | `rvk-compliance-premium.css` | `rvk-compliance-visual.js` |
| Business Facilitation | `rvk-business-premium.css` | `rvk-business-visual.js` |
| Contact | `rvk-contact-premium.css` | `rvk-contact-map.js` |
| Team | `rvk-team-premium.css` | `rvk-team-premium.js` |

### Contact page map

The contact page includes an interactive **Office map** (`#rvk-office-map`) powered by Leaflet and OpenStreetMap. OpenStreetMap was chosen over Google Maps embeds to avoid the "For development purposes only" watermark on embedded Google Maps.

Each of the 10 offices has:
- A branch card with address, phone, and email
- A Google Maps deep link ("Open in maps")
- A map marker (click for details)

---

## Branch offices

| # | Location | Label | Email |
|---|---|---|---|
| 1 | Chennai | Registered Office | assurance@rvks.in |
| 2 | Bengaluru (Sanjay Nagar) | Second Office — FF-A, Shiva Enclave | bangalore@rvks.in |
| 3 | Hyderabad | Branch Office | hyderabad@rvks.in |
| 4 | Bengaluru (Sanjay Nagar) | FF-B & SF-B, Shiva Enclave | bangalore@rvks.in |
| 5 | Devanahalli | Branch Office | subbu@rvks.in |
| 6 | Mumbai (Sion East) | Branch Office | puneet@rvks.in, hetal@rvks.in |
| 7 | Bengaluru (Basavanagudi) | Branch Office | pankaj@rvks.in |
| 8 | Bengaluru (K Narayanpura) | Branch Office | nitin@rvks.in |
| 9 | Vijayawada (Gollapudi) | Branch Office | yashodhan@rvks.in |
| 10 | Nashik | Branch Office | puneet@rvks.in |

Full addresses and phone numbers are maintained in `contact-us.html`.

---

## Contact forms and PHP backend

The site supports multiple form-handling approaches:

### 1. Simple contact handler — `contact-form/contact.php`

Uses PHP's native `mail()` function. Configure at the top of the file:

```php
$from = 'your-from@rvks.in';
$sendTo = 'assurance@rvks.in';
$subject = 'New message from contact form';
```

### 2. Advanced form handler — `src/`

Uses PHPMailer, server-side validation, optional CAPTCHA and reCAPTCHA:

```
src/
├── index.php              # POST endpoint
├── FormHandler.php        # Core handler class
└── ReCaptchaValidator.php # Google reCAPTCHA v2/v3
```

Example usage pattern (from `FormHandler.php` docblock):

```php
$fh = FormHandler::create()
    ->validate(function($validator) {
        $validator->fields(['name','email'])->areRequired()->maxLength(50);
        $validator->field('email')->isEmail();
    })
    ->sendEmailTo('assurance@rvks.in');

$fh->process($_POST);
```

### 3. Career form — `contact-form/career.php`

Full HTML careers page with embedded form. Uses the same YIT theme stack as other pages.

### Server requirements for forms

- PHP 7.0+ with `mail()` or SMTP configured
- For PHPMailer SMTP: configure `$mail->isSMTP()`, host, port, credentials in form handler
- Writable temp directory for file uploads (if enabled)
- PHP sessions (if CAPTCHA is enabled)

> **GitHub Pages:** Static hosting on GitHub Pages will **not** run PHP. Forms require a PHP-capable host (shared hosting, VPS, or similar).

---

## Third-party integrations

| Integration | Where | Notes |
|---|---|---|
| Google Analytics | `<head>` on main pages | UA-176749999-1 |
| Collect CDN launcher | `<head>` on main pages | Live chat / engagement widget |
| WordPress blog | External at `rvks.in/blog/` or `rvks.in/blogs/` | Linked from UPDATES menu |
| Twitter | `@RVKSCAs` | Footer + legacy `twitter-feed/` module |
| LinkedIn | RVKS company page | Footer link |
| Leaflet / OpenStreetMap | `contact-us.html` | Office location map |
| Google Search Console | `google81c095d84a225fed.html` | Domain verification file |

### Legacy Twitter feed

The `twitter-feed/` directory contains a PHP-based Twitter widget (`TweetPHP`, `tmhOAuth`). It requires valid Twitter API credentials in `twitter-feed/twitter-api.php`. **Do not commit live API secrets** — configure credentials on the server only.

---

## SEO and discovery files

| File | Purpose |
|---|---|
| `robots.txt` | Allows all crawlers; points to `https://www.rvks.in/sitemap.xml` |
| `sitemap.xml` | Machine-readable URL list for search engines |
| `sitemap.html` | Human-readable sitemap |
| `ror.xml` | Extended resource map |
| `google81c095d84a225fed.html` | Google site verification |

Each HTML page includes `<meta name="description">`, `<meta name="keywords">`, and Open Graph–ready title tags appropriate to the page content.

---

## Local development

### Static preview (HTML/CSS/JS only)

Any local static server works for browsing pages. Forms will not submit without PHP.

**Python 3:**
```bash
cd /path/to/RVKS
python3 -m http.server 8080
# Open http://localhost:8080
```

**PHP built-in server (includes form testing):**
```bash
cd /path/to/RVKS
php -S localhost:8080
# Open http://localhost:8080
```

### Editing workflow

1. Edit HTML in the root directory (or SCSS in `scss/` if recompiling theme CSS)
2. For premium pages, edit the matching `css/rvk-*-premium.css` and `js/rvk-*.js` files
3. Preview locally
4. Commit and push to GitHub (see [Git workflow](#git-workflow))
5. Deploy to production web server

### Adding a new page

1. Copy `standard template.html` to a new `.html` file
2. Update `<title>`, meta description, and body content
3. Include `rvk-premium-chrome.css` and `rvk-premium-chrome.js` for consistent header/footer
4. Add page-specific premium CSS if needed
5. Add URL to `sitemap.xml` and `sitemap.html`

---

## Deployment

### Recommended hosting

This site is designed for a **traditional LAMP/LEMP stack** or any PHP-capable web host:

- Apache or Nginx
- PHP 7.4+ (for forms)
- Document root pointing to the repository root (or a deployed copy)

### Deployment steps

1. Clone the repository on the server:
   ```bash
   git clone https://github.com/iamsridharan/rvks-website.git /var/www/rvks.in
   ```
2. Ensure `career.php` is reachable (copy or symlink from `contact-form/career.php` if needed)
3. Configure PHP mail or SMTP for contact forms
4. Point DNS for `rvks.in` and `www.rvks.in` to the server
5. Enable HTTPS (Let's Encrypt recommended)
6. Verify Google Search Console and Analytics are receiving data

### Domain migration note

All references to the former domain `rvkassociates.com` have been updated to **`rvks.in`** across HTML, PHP, sitemaps, and robots.txt.

---

## Recent changes (May 2026)

A detailed change log is maintained in [`website-changes-log-27-may-2026.txt`](website-changes-log-27-may-2026.txt). Summary:

### Site-wide
- Removed "CONNECT" from top menu
- Corrected partner count to **14** across main pages
- Updated header logo to `rvks-header-logo.png`

### Contact page
- Updated all 10 office addresses, phones, and emails
- Added interactive Leaflet office map
- Premium contact page redesign

### Profile (About Us)
- Mission statement wording improved ("operational ease" replacing "enjoyment")

### Compliance page
- Full premium redesign with new team photo
- Fixed banner/breadcrumb and service offerings section backgrounds

### Business Facilitation page
- Full premium redesign
- Content reorganized into 6 service areas
- New advisory team photo

### Services & Home
- Updated Compliance and Business Facilitation descriptions to match new pages

---

## Legacy and duplicate files

These files exist in the repo but are **not** the current canonical versions:

| File | Status |
|---|---|
| `cc.html` | Old compliance page copy — use `compliance.html` |
| `bsc.html` | Old business services copy — use `business-services.html` |
| `team.html` | Older team page — use `rvks-team.html` |
| `contact-form/index*.html` | PHPMailer demo pages, not production pages |
| `twitter-feed/` | Legacy social widget — requires API keys |

When making content updates, edit the **canonical** pages listed in [Site map and pages](#site-map-and-pages), not the legacy copies.

---

## Git workflow

```bash
# Clone
git clone https://github.com/iamsridharan/rvks-website.git
cd rvks-website

# Make changes, then commit
git add .
git commit -m "Describe your change"

# Push
git push origin main
```

**Default branch:** `main`  
**Remote:** `origin` → `https://github.com/iamsridharan/rvks-website.git`

---

## Security notes

- **Do not commit** SMTP passwords, Twitter API keys, or reCAPTCHA secret keys
- Review `contact-form/contact.php` — update placeholder email addresses before production use
- The `twitter-feed/twitter-api.php` file contains OAuth credentials; rotate keys if this repo is ever made public with secrets exposed
- Keep PHP and server software patched on the production host
- Restrict write access to `cache/`, `tmp/`, and upload directories on the server

---

## Copyright

© **R V K S and Associates, Chartered Accountants**. All rights reserved.

Website content, branding, and imagery are proprietary to the firm. The underlying YIT HTML template is a third-party commercial theme; RVK premium customizations and firm-specific content are maintained in this repository.

---

## Quick reference

| Need to… | Edit this |
|---|---|
| Change home page content | `index.html` |
| Update office addresses | `contact-us.html` + `js/rvk-contact-map.js` |
| Change header/footer styling | `css/rvk-premium-chrome.css` |
| Update services copy | Respective service `.html` file |
| Fix form recipient email | `contact-form/contact.php` or `src/FormHandler.php` usage |
| Add a page to Google | `sitemap.xml` |
| See what changed recently | `website-changes-log-27-may-2026.txt` |

For questions about the website repository, contact the firm at [assurance@rvks.in](mailto:assurance@rvks.in).
