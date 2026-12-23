# Uzair Khan — Personal Portfolio

A responsive, approachable portfolio built with HTML, CSS, and vanilla JavaScript. No build step, framework, server database, or external runtime service is required.

## Preview and publish

1. Extract the ZIP. Open `index.html` in your browser or, for a local HTTP preview, run `python -m http.server 8000` from the extracted folder, then visit http://localhost:8000.
2. Create a public repository named `UzairKhan12112005.github.io` (or use an existing user-site repository after backing up its contents).
3. Upload the extracted files and folders into the repository root, rather than the ZIP file. Preserve the `assets/` directory and font licenses, and include `.nojekyll`.
4. In repository Settings → Pages, choose Deploy from a branch, select main and /(root), and save.
5. When deployment completes, check the Pages settings for the actual URL. The expected address is https://uzairkhan12112005.github.io/.

Official instructions: https://docs.github.com/en/pages/quickstart

## Structure
- `index.html`: full portfolio, including expandable project case studies, in-page résumé, and contact options.
- `projects.html`: optional standalone project case studies (legacy links remain available).
- `resume.html`: optional separate print-ready résumé page; the portfolio has an embedded version as well.
- `styles.css`: self-hosted DM Sans and Lora fonts, modern editorial light/dark themes, responsive layouts, a restrained editorial layout, real portrait and campus photography, and reduced-motion rules.
- `script.js`: theme preference, navigation states, project filtering, scrolling enhancements, and copy-email interaction.
- `assets/`: supplied portrait, McMaster campus image, and decorative signature; self-hosted open-source fonts and their OFL license files.
- `.nojekyll`: serves raw static files on GitHub Pages.

## Add or edit projects

1. Edit a project card in `index.html`, or copy a card and update its category, title, summary, tags, and repository URL. Each category should match one of the filter button `data-filter` values.
2. Add a native `details.project-detail` disclosure with the case study inside the project card, using a unique `id`. The separate `projects.html` page can also be updated if desired.
3. Add a corresponding navigation link on the case study page; modify the initial project count if adding/removing cards.
4. Update your résumé if the project belongs there.

The portfolio case study does not link to a repository that has not been provided/created. Once you publish, replace its "Explore site" link with your actual source repository if desired. Review the public contact details, dates, availability, and publication rights for your supplied photo and signature before deploying. Signature is included as a decorative sign-off with your permission; remove `assets/signature.webp` and the `signoff` block if you prefer not to publish it.

Project cards emphasize verified technical descriptions. Case-study workflow diagrams are conceptual illustrations, not gameplay screenshots or official artwork. Portfolio development is AI-assisted and the case study is transparent about the provided direction and implementation. Fonts are distributed under the SIL Open Font License (see supplied license files).

## Accessibility and privacy

Case studies and the email composer choices use native HTML details/summary controls, with no popup or new page needed. Résumé links open the in-page résumé. Theme switching, scroll effects, and filters are progressive enhancements. Animations respect the operating system's reduced-motion setting. The website uses local assets, no trackers, and no external scripts or APIs. No telephone number is included.

Email links open a composer, not an automatically sent message. Select Gmail, Outlook, or the default mail app; visitors may need to sign in or configure their mail application. Copy-email remains available as a fallback.

The résumé now begins with a professional profile summary; the education section is last. The public version intentionally omits the phone number. Only completed and verified certifications should be added.
