# Sourav Dey | Research & Engineering

A static, responsive portfolio for Sourav Dey. Open index.html to preview it. The CV, case studies, fonts, and illustrations are included. No build step or API key is needed.

## Publish on GitHub Pages

1. Sign into the SouravDey1 account and create a public repository named souravdey1.github.io. If it already exists, inspect the current site before merging these files.
2. Extract this ZIP and commit its contents to the root of the main branch. index.html, site.js, style.css, assets/, and work/ should be at the top level. The archive includes an empty .nojekyll file.
3. Open Settings → Pages → Build and deployment. Choose Deploy from a branch, main, and /(root). Save.
4. Wait for the Pages deployment to finish. Use the Visit site link in Settings → Pages to verify the live site before placing it on an application.
5. In your GitHub profile, select Edit profile and add your confirmed live address to the Website field.

## Maintain the portfolio

Edit index.html for the homepage, work/*.html for case studies, style.css for appearance, and site.js for the MRI atlas, filters, and duty-cycle calculator. Replace assets/Sourav-Dey-CV.pdf to update the public CV. Edit the email on the homepage and in the CV together. Update conference status or add a DOI only when confirmed. The image credits and font licenses are in assets/.

GitHub Pages documentation: https://docs.github.com/en/pages/quickstart

The portfolio includes four featured case studies and a searchable work archive covering research, engineering, software, training, and activities. Edit work/archive.html to update the entries. The archive uses archive.css and archive.js. The MRI viewer runs offline using the MNI152 reference atlas files in assets/atlas. See atlas-CREDITS.txt in that folder for licensing. The PPG firmware and MATLAB recorder are in assets/project-files.
