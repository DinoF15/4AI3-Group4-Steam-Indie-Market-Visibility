# GameAudit single-page walkthrough

Open `index.html` directly in a browser. All styling, scripts and fixture data are in this file.

1. Project Atlas is prefilled. Use **Load Project Atlas** to restore it, or edit the fields.
2. Select **Generate assessment**.
3. Use the section navigation or Previous / Next buttons to move through Overview, Comparable games, Pricing, Reception and Recommendations.
4. Click a comparable title to inspect shared features and differences.
5. Try another price in Pricing; the price position and overview update against the same fixed example set.
6. Select **Edit project** to return to the form. **Test data / JSON** below the report exposes the current request and example results.

All comparison titles and model scores are fictional. Models do not run. Custom concepts are labelled as using the fixed Atlas fixture. No inputs are stored or transmitted.

The architecture diagram is in `docs/system-flow.md`.

## GitHub Pages

Live URL:
https://dinof15.github.io/4AI3-Group4-Steam-Indie-Market-Visibility/

Push the files, choose **GitHub Actions** in repository Settings / Pages, and run **Deploy GameAudit mockup**. The repository project site does not replace the portfolio at the base domain. GitHub Pages is enabled and has been deployed. Re-run the manual workflow after pushing website changes.

## Reduced project scope

The final walkthrough will use TF-IDF comparable matches, observed-price quartiles and binary reception (Strong / Other). The existing pricing regressors remain a separate retrospective course experiment. Results will be generated offline; no arbitrary-input model service is planned. The website remains one self-contained HTML file.
