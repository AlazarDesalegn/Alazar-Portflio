# Page-by-page code guide

Each page below has its own editable HTML file at the root of the project. Open that file in VS Code to see and change the complete page markup.

## 1. Home — `index.html`
The landing page: name, animated job title, short introduction, profile image, action buttons, social links, skills, services, statistics, and contact call-to-action. The animated job title is powered by `js/typing.js`.

## 2. About — `about.html`
Contains the about introduction, profile image, personal details, learning journey, and summary of work. Edit the text directly in this file.

## 3. Projects — `projects.html`
Contains project cards and category buttons. Each card has a `data-category` value (`web`, `php`, or `database`) that must match the filter buttons. The filter behavior is in `js/filter.js`. Replace placeholder preview images and demo/source links with your real project assets and URLs.

## 4. Certificates — `certificates.html`
Contains certificate cards. The included SVGs are visual placeholders because certificate JPGs were missing from the uploaded project. Replace the image paths with real certificate scans/screenshots before publishing.

## 5. Resume — `resume.html`
Contains education, experience, and technical skills. The CV action opens the contact page because no CV PDF was included in the uploaded ZIP. If you add a real PDF later, you can change the button URL to that file.

## 6. Contact — `contact.html`
Contains contact information and the messoft rose form. Update the email and phone placeholders with details you want to publish. The form submits to `php/contact.php`; sending requires PHP hosting with mail configured.

## 7. Not found — `404.html`
A simple page for missing URLs, with a link back to the home page.

## Shared styling
- `css/style.css`: original base component styles.
- `css/responsive.css`: mobile and tablet layout rules.
- `css/animation.css`: motion effects.
- `css/theme-refresh.css`: the refreshed visual design and palette. This file loads last so its styles override the older palette.

## Shared JavaScript
- `js/script.js`: mobile menu, loader, reveal animations, back-to-top.
- `js/darkmode.js`: light/dark theme toggle and browser preference persistence.
- `js/typing.js`: home-page typewriter text.
- `js/filter.js`: projects page filtering.

## Folder structure
See the tree in `README.md`. Keep the relative paths the same when moving files; HTML pages expect the CSS, JS, and images folders to stay beside them.


## Layout spacing update

The vertical space between sections has been reduced in `css/theme-refresh.css`: 52px on desktop, 44px on medium screens, and 36px on mobile. The home hero bottom padding and section-heading margins are also smaller. Adjust the final “Compact section spacing” rules in that stylesheet if you want the layout tighter or more spacious.
