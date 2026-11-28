# DAA Lab Question Bank

A clean, static website for **Design and Analysis of Algorithms (DAA)** lab exam preparation. It organizes all 27 official practical assignments across Units 1–5 and provides one-click `.docx` downloads containing the complete C program, sample input/output, time complexity, space complexity, and result.

## Structure

- `index.html` — Main question bank homepage
- `style.css` — Responsive styling
- `script.js` — Question data, unit sections, and search filtering
- `documents/` — Pre-generated Word documents (`Q01_Insertion_Sort.docx` through `Q27_Rod_Cutting.docx`)

## Local Use

Open `index.html` directly in any modern web browser, or serve the folder with any static file server. No backend, database, or build step is required.

## Manual Netlify Deployment

1. Log in to Netlify.
2. Go to **Sites** → **Add new site** → **Deploy manually**.
3. Drag and drop the `LAB` project folder (containing `index.html`, `style.css`, `script.js`, and `documents/`).
4. Netlify will publish the static site immediately without a build command.
