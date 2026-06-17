# Finance Tools Hub

Free online financial calculators — EMI, SIP, FD, GST, Age, and more.

## Local preview

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

This is a static site. Deploy the **project root** folder (where `index.html` lives).

### Netlify
1. Push the project to GitHub.
2. In Netlify: **Add new site → Import from Git**.
3. Build command: leave empty.
4. Publish directory: `.` (root).
5. Deploy.

`netlify.toml` is already included.

### Vercel
1. Push the project to GitHub.
2. In Vercel: **Add New Project** and import the repo.
3. Framework preset: **Other**.
4. Root directory: `.`
5. Deploy.

### GitHub Pages
1. Push the project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Source: **Deploy from a branch**.
4. Branch: `main`, folder: `/ (root)`.
5. Save.

`.nojekyll` is included for GitHub Pages.

## Before going live

- Update the contact email in `pages/contact.html` (`your-email@example.com`).

## Project structure

```
├── index.html              # Home page
├── 404.html                # Not found page
├── assets/
│   ├── css/
│   │   └── style.css       # Site styles
│   └── js/
│       ├── emi.js          # EMI calculator logic
│       ├── sip.js          # SIP calculator logic
│       ├── fd.js           # FD calculator logic
│       ├── gst.js          # GST calculator logic
│       └── age.js          # Age calculator logic
├── calculators/
│   ├── emi.html
│   ├── sip.html
│   ├── fd.html
│   ├── gst.html
│   └── age.html
└── pages/
    ├── about.html
    ├── contact.html
    ├── privacy-policy.html
    └── disclaimer.html
```
