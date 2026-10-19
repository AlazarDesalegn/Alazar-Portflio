# Alazar Desalegne — Portfolio Website

A responsive, multi-page portfolio website refreshed with a peach and burgundy palette. The website keeps the original project content and profile photo while improving layout, mobile navigation, theme switching, interactions, accessibility, and missing project/certificate preview images.

## Folder structure

```text
Alazar-Portflio-main/
├── index.html                 # Home page and introduction
├── about.html                 # About, personal details, journey
├── projects.html              # Project cards and category filters
├── certificates.html          # Certificates/credentials page
├── resume.html                # Education, experience, skills
├── contact.html               # Contact details and contact form
├── 404.html                   # Not-found page
├── css/
│   ├── style.css              # Original/base component styles
│   ├── responsive.css         # Responsive breakpoints
│   ├── animation.css          # Motion and hover effects
│   └── theme-refresh.css      # New palette and refreshed visual design
├── js/
│   ├── script.js              # Mobile navigation, loader, reveal, back-to-top
│   ├── darkmode.js            # Theme toggle and saved preference
│   ├── typing.js              # Animated role text on the home page
│   └── filter.js              # Project category filter
├── images/
│   ├── alazar.png             # Existing profile photo
│   ├── projects/              # Included SVG preview illustrations
│   └── certificates/          # SVG placeholders to replace with real certificates
├── php/
│   └── contact.php            # PHP form handler (requires a configured PHP server)
├── PAGE-BY-PAGE-GUIDE.md      # Quick guide to each page and supporting code
└── README.md
```

## Run the website

### Simple preview
Open `index.html` in a browser. Most front-end features work without a server.

### Recommended local server
If Python is installed, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

### Contact form
The form posts to `php/contact.php`, so it needs a PHP-capable web server. The PHP `mail()` function must be configured by the hosting provider/server; a static preview or basic Python server cannot send messoft roses.

## Main palette

- Burgundy: `#741A2F`
- Warm peach-white page background: `#FFF7F2`
- Card background: `#FFFFFF`
- Muted text: `#76545B`
- Soft soft rose surface: `#FFE6DA`
- Border: `#F0D8CE`

The theme button switches between the light palette and a dark teal palette. The selected theme is saved in the browser.

## Personalize before publishing

1. Confirm the email and phone shown on `contact.html`.
2. Update project descriptions and replace the temporary project inquiry/GitHub profile links with each project’s real live-demo and repository URLs in `projects.html`.
3. Replace the certificate SVG illustrations in `images/certificates/` with real certificate images, and update their `src` paths.
4. If you want social buttons on the home page, replace the placeholder `href="#"` values with your real profile URLs.
5. Check the contact email recipient in `php/contact.php` before deploying.
6. Review all content for accuracy and test on a phone.

## Notes

- Project preview illustrations and certificate illustrations are included because the original JPG paths were referenced in HTML but the JPG files were not present in the uploaded ZIP.
- Certificate illustrations are placeholders, not real certificates.
- The “Request CV” buttons lead to the Contact page because the original ZIP did not contain `files/Alazar_CV.pdf`.
- The site uses Google Fonts and Font Awesome from CDNs, so those assets require an internet connection.
