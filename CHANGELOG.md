# Change Log

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [2.7.0] - 2026-12-30

### Fixed
- Production crash "Unexpected token '<' ... is not valid JSON" caused by the prerender loader manifest and a stale service worker.
- Google Analytics now loads on every visit after the cookies were accepted.
- Social share image and business JSON-LD image URLs.

### Changed
- The service worker is limited to `/admin/` (`admin-sw.js`); the old public worker removes itself.
- Hero image is served in four AVIF sizes.

### Removed
- Unused dependencies (`dotenv`, `nodemon`, `vite-imagetools`) and old `Ad*` names on the admin portal.

---

## [2.6.2] - 2026-10-14

### Added
- Faster page loading and improved search engine (SEO) visibility for public pages.

### Changed
- Upgraded social media preview images and page title settings for better sharing results.
- Improved cookie banner behavior so the website loads smoothly without hidden background errors.

### Removed
- Removed outdated tools that were causing reliability issues during updates.

### Fixed
- Fixed automated website crashes during new release deployments.
- Resolved background test issues to ensure system stability.

---

## [2.6.1] - 2026-10-14

### Added
- Added `llms.txt` to optimise the site for LLM search agents and AI crawlers.
- Added lazy loading for `Reference` and `FAQ` sections and all admin portal pages.
- Added a link to `Navbar.jsx` to navigate easily to the FAQ section.

### Changed
- Deleted the animation from the hero image and corrected its responsiveness.
- Replaced the *3000x3000* pixel size PNG favicon with a *128x128* SVG version.
- Replaced the *5000x5000* pixel size hero img with a *1920x1920* version.

### Fixed
- Enhanced reference image upload logic by adding allowed image formats.

---

## [2.6.0] - 2026-09-30

### Added
- Added a FAQ section to the home page with answers about pricing, scheduling, warranties, and other service details.

### Fixed
- When the *User data* modal is open on the admin portal, the blurred background now hides both open sidebars: the default navigation bar on the left and the edit sidebar on the right on the Ad creation page.
- When the user saves the *User data* modal, the page now refreshes instead of reloading.
- There was a typo in the services section of the website: there is an “&mdash“ text instead of the "—" symbol in the “Maintenance“ card’s text.

---

## [2.5.1] - 2026-09-23

### Fixed
- Fixed the broken PDF link at the bottom of the Privacy Policy page.
- Fixed the unclickable logos in the "Brands we use" section on the website.
- Fixed a bug where users with active ad blockers couldn't load or use the advertisement creator.

---

## [2.5.0] - 2026-09-23

### Added
- Added an interactive advertisement creator with template and AC unit selection, customizable text, pricing, logo and phone options.
- Added a comprehensive changelog covering releases from v1.0.0 through v2.4.2: documented major features, improvements, bug fixes, removals, and security updates for each release.
- Added an admin dashboard with overview statistics, revenue charts, activity summaries, popular equipment and cities, and job-status visualisations.
- Added a responsive custom 404 page for unmatched URLs, including navigation back to the homepage.

### Changed
- Deleted the *HVAC Unit name* from the single job item to create a better layout.

### Fixed
- Fixed the colour of the admin portal's loading page text to match dark mode colours.
- Fixed a broken link preventing users from accessing the privacy policy PDF.

---

## [2.4.2] - 2026-09-16

### Fixed
- Fixed an issue in the Visual Design tool where some uploaded photos from mobile devices appeared sideways or incorrectly rotated.
- Resolved various minor bugs within the Visual Design workflow.

---

## [2.4.0] - 2026-09-16

### Added
- **AI Visual Design Studio:** Introduced a complete workflow to generate HVAC unit visualisations on images. This includes image upload, placement selection, mask drawing, downloading, and a full design history.
- **Dark Mode:** Added a theme toggle switch to the Profile Panel, allowing users to switch the Admin Portal between light and dark modes.

### Changed
- **Reference Management:** The reference history list now refreshes automatically in real-time after a successful image upload, eliminating the need for manual page reloads.

### Fixed
- Resolved a visual overflow bug within the drag-and-drop image upload area.

---

## [2.3.0] - 2026-09-09

### Added
- **Account Management:** Introduced responsive modals for editing personal profile and company details in the Admin Portal.
- **Profile Pictures:** Added support for profile pictures, including an automatic placeholder fallback if no image is uploaded.

### Changed
- **UI/UX Improvements:** Upgraded the PWA installation alerts to use sleek, timed toast notifications instead of intrusive default alerts.

### Removed
- The `bug reports` module and its associated data have been completely removed from the platform.

---

## [2.2.0] - 2026-09-02

### Added
- **Job Management:** Introduced a fully responsive page in the Admin Portal to create, edit, and delete jobs.
- **Job Statuses:** Users can now mark specific jobs as either *completed* or *pending*.
- **Reference Image Downloads:** Added a download button for reference images (images are automatically converted to standard PNG format for better compatibility).
- **Public Website:** Added a new scrolling brand logo section to the homepage to showcase company partners and utilized brands.

### Fixed
- **Client List:** Resolved a bug where clicking on a client item would incorrectly open both the edit and delete modal windows at the same time.

---

## [2.1.1] - 2026-08-26

### Changed
- Improved website loading speed and reliability by preventing the server from entering sleep mode during periods of inactivity.

### Added
- Automated uptime monitoring that immediately notifies the developer if the platform becomes inaccessible.

---

## [2.1.0] - 2026-08-23

### Changed
- Updated the textual content on the Privacy Policy page and replaced the downloadable PDF with the newest version.
- Translated admin error messages from English to Hungarian for better localised feedback.
- Improved UX in the Admin Portal by making entire client list items clickable.

### Fixed
- Resolved a z-index issue where the side navigation bar overlapped with modal windows.
- Fixed the active state button colour for the *current page* indicator in the admin portal.

### Security
- Integrated the Cloudflare Turnstile widget to ensure a more secure and bot-protected login process.
- Reduced the maximum allowed login attempts from 10 to 5 to better prevent brute-force attacks.

---

## [2.0.0] - 2026-08-22

### Added
- **Admin Portal:** A brand new, secure dashboard to manage daily operations.
- **Client Management:** Complete system to track and manage client details.
- **Reference Management:** Easily upload, edit, and manage reference images with a new drag-and-drop interface.
- **Installable App (PWA):** The admin interface can now be installed as a standalone application on both desktop and mobile devices directly from the profile menu.
- **Animations:** Added smooth scroll animations and dynamic milestones to the public website.

### Changed
- **Website Overhaul:** The entire public website has been rebuilt with modern technologies.
- **Redesigned Hero Section:** A completely fresh and modernized top section for the landing page.
- **Improved Dark Mode:** Refined colors and contrast across the site for better readability and accessibility.
- **Modernized UI:** Replaced older graphics with a consistent icon set.

### Fixed
- Resolved a lingering horizontal scrollbar issue on smaller screens.
- Fixed overlapping layout elements in the mobile navigation view.

### Security
- **Authentication:** Implemented a secure, fully protected login and logout system for the admin panel to prevent unauthorized access.

---

> **Legacy Notes:**
> Versions prior to `2.0.0` *(v1.x.x)* represent the initial, static HTML/CSS build of the website. The full history and source code of this deprecated version are securely preserved in a separate [GitHub repository](https://github.com/Dlevy004/patyod-klima-website).

---

## [1.2.0] - 2025-12-08

This release features a complete design overhaul and a modernized technical foundation for better performance and accessibility.

### Fixed
- Major improvements with navigation for keyboard-only users and screen readers (theme switcher, mobile menu's close button).
- Optimized the main hero image and the reference images to improve page load speed.
- The phone numbers in the "Contact" section are now clickable, making it easy to call from a mobile device.
- Corrected the logo link in "Footer" section to properly scroll back to the top of the page.
- Hid all decorative icons from screen readers to reduce noise.
- Fixed the "Scroll to Top" button's size scaling and accessibility labels.

### Changed
- The entire website (all sections, navbar and footer) has been updated with a modern, consistent design.
- The layout now adapts smoothly to any screen size using modern CSS, eliminating layout jumps from small phones to ultra-wide monitors.
- Enhanced styling and visibility for dark mode across all sections.
- Added ***Parallax scrolling*** for desktop backgrounds.

### Security
- Enhanced security for external links (Facebook, Privacy Policy) that open in a new tab (like the Privacy Policy).
- Google Analytics scripts now only load *after* the user explicitly accepts cookies.

---

## [1.1.0] - 2025-09-10

### Added
- Google Analytics integration with cookie tracking
- Updated Privacy Policy to include information about data collected with Google Analytics

### Fixed
- Fixed bugs with the Scroll-up button
- Corrected the background image of the Contact section
- Fixed bugs with the swiper in reference section

### Changed
- Updated styling and layout of the Hero section
- Updated the background of the Reference section
- Removed the top margin from the Reference section
- Replaced JPG and PNG images with optimized WebP or AVIF versions

---

## [1.0.0] - 2025-09-06

### Added
- Initial release of the website.
- Basic structure including header, hero, services, references, contact section and footer.
- Basic CSS and JavaScript functionalities implemented.