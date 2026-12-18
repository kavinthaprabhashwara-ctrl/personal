# Kavintha Prabhashwara Illangasinghe | Personal Website

A personal portfolio website with a 3D, IT-inspired theme, built with plain HTML, CSS and JavaScript. No frameworks or build tools are needed, so it can be hosted for free on GitHub Pages.

**Owner:** Kavintha Prabhashwara Illangasinghe, Assistant IT Manager at Lily Beach Resort & Spa, Huvahendhoo, Maldives

## Features

- 3D rotating cube and tilt-on-hover cards and photos (CSS 3D transforms)
- Interactive particle-network background and animated perspective grid
- Typing animation for roles
- Sections: About, Passions & Interests, Experience timeline, Education, Gallery, Contact
- Filterable photo gallery (Lifestyle, Style, University Life, Profile)
- Responsive layout for phones, tablets and desktops
- Keyboard-friendly focus styles and reduced-motion support
- Placeholder shown automatically if a profile image is missing

## Project structure

```
.
├── Home.html            # Main page (rename to index.html for GitHub Pages)
├── README.md
├── statics/
│   ├── styles.css       # All styling and 3D effects
│   └── main.js          # Animations, tilt, gallery filter, particle background
└── images/
    ├── Lifestyle/       # Life_1.jpg, Life_2.jpg, Life_3.jpg, Life_4.jpg
    ├── Profile/         # Profile.jpg, Profile_2.jpg
    ├── Style/           # Style_1.jpg, Style_2.jpg
    └── University_Life/ # Uni_1.jpg, Uni_2.jpg, Uni_3.jpg
```

### Image sizes

| File | Size (px) |
|------|-----------|
| Life_1.jpg | 1728 × 1344 |
| Life_2.jpg | 960 × 1706 |
| Life_3.jpg | 960 × 1002 |
| Life_4.jpg | 720 × 540 |
| Profile.jpg | 960 × 960 |
| Profile_2.jpg | 960 × 1706 |
| Style_1.jpg | 1728 × 1296 |
| Style_2.jpg | 1728 × 1365 |
| Uni_1.jpg | 1728 × 1296 |
| Uni_2.jpg | 1280 × 960 |
| Uni_3.jpg | 1280 × 855 |

Tip: compress each photo to roughly 300 KB (for example with [Squoosh](https://squoosh.app)) for faster loading.

## Run locally

1. Download or clone the repository.
2. Open `Home.html` in any modern browser.

Or use a local server:

```bash
python -m http.server 8000
# then visit http://localhost:8000/Home.html
```

## Deploy on GitHub Pages

1. Create a new repository on GitHub, for example `kavinthaprabhashwara-ctrl.github.io` for a root user site.
2. Upload all files, keeping the folder structure.
3. Rename `Home.html` to `index.html` so the site opens at the root URL.
4. Go to **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
6. After a minute or two the site will be live at `https://<username>.github.io/` (or `https://<username>.github.io/<repo-name>/` for a project site).

Using Git from the command line:

```bash
git init
git add .
git commit -m "Initial commit: personal website"
git branch -M main
git remote add origin https://github.com/kavinthaprabhashwara-ctrl/<repo-name>.git
git push -u origin main
```

## Customisation

- **Text and links:** edit `Home.html`.
- **Colours:** change the CSS variables at the top of `statics/styles.css` (`--c1`, `--c2`, `--c3`, `--bg`).
- **Typing roles:** edit the `roles` array in `statics/main.js`.
- **Add a gallery photo:** copy a `<figure>` block in the gallery section, set `data-c` to `life`, `style`, `uni` or `me`, and update the image path.

## Contact

- Email: [kavinthaprabhashwara@gmail.com](mailto:kavinthaprabhashwara@gmail.com)
- WhatsApp: [+94 71 193 6900](https://wa.me/94711936900)
- LinkedIn: [kavintha-illangasinghe](https://www.linkedin.com/in/kavintha-illangasinghe/)
- GitHub: [kavinthaprabhashwara-ctrl](https://github.com/kavinthaprabhashwara-ctrl)
- Facebook: [kavintha.illangasinghe](https://www.facebook.com/kavintha.illangasinghe/)
- YouTube: [@kavinthaillangasinghe1750](https://www.youtube.com/@kavinthaillangasinghe1750)

## Licence

© Kavintha Prabhashwara Illangasinghe. All rights reserved. Personal photos and content may not be reused without permission.
