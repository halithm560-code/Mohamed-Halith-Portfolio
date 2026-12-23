# Mohamed Halith S — Interactive 3D Portfolio

An interactive isometric-room portfolio adapted from the supplied 3D portfolio source and converted to **React + Vite**. The original Three.js / React Three Fiber scene, GLTF model assets, object animations and hover interactions are retained; the portfolio content has been updated using the supplied resume.

## Included profile details

- **Name:** Mohamed Halith S
- **Title:** B.E. Mechanical Engineering | III Year
- **Email:** halithm560@gmail.com
- **Phone:** +91 9092848112
- **LinkedIn:** https://linkedin.com/in/mohamed-halith-s08
- **GitHub:** Not supplied in the resume; no GitHub URL is fabricated.

The original upload was a DOCX resume, not a PDF. `public/resume-original.docx` preserves that uploaded document. `public/resume.pdf` is a PDF export of the supplied DOCX so the portfolio's download button can offer a PDF. Replace it with the original PDF if you have a separate original PDF version.

## Requirements

- Node.js 18 or newer
- npm 9 or newer

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository into Vercel.
3. Select **Vite** (or use the detected defaults).
4. Build command: `npm run build`.
5. Output directory: `dist`.

## Contact form behaviour

The contact form validates required fields and email format. Since no backend or email service credentials were provided, it opens the visitor's configured email application with a prefilled message using `mailto:`. It does **not** claim that a message was sent. For direct website submissions, connect a backend or a service such as Formspree/EmailJS and configure its endpoint/credentials.

## Personal links

The LinkedIn URL is taken from the supplied resume. A GitHub URL was not present, so the project intentionally omits a GitHub profile link. Add the verified URL in `src/components/PortfolioContent.jsx` if you want it included.

## Main structure

```text
my-portfolio/
├── public/
│   ├── assets/
│   ├── models/
│   ├── resume.pdf
│   └── resume-original.docx
├── src/
│   ├── assets/
│   ├── components/
│   ├── models/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Notes

- The 3D scene is best experienced on a modern desktop or mobile browser with WebGL support.
- Use the top navigation for accessible shortcuts to portfolio sections; clicking scene objects also opens related sections.
- The resume photo embedded in the supplied DOCX is reused as the profile image.
