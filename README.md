# LyricBoard

A pinterest-inspired note taking app, specifically for lyric ideas and songwriting.

### Tech Stack
**Frontend**: Vite, React 18, React Router
Styling: Tailwind CSS, PostCSS, Autoprefixer

**Backend**: Express 5, CORS, dotenv

**Database**: MySQL (via mysql2)

**Tooling**: ESM modules ("type": "module")


1) Prerequisites

- Node.js ≥ 18
- npm, pnpm, or yarn
- A running MySQL instance and a database you can connect to (.sql script in repo)

2) `npm install`

3) Create .env file in project root
```
PORT=
DB_HOST=
DB_PORT=
DB_USER=
DB_PASSWORD=
DB_DATABASE=
```

4) `npm run dev

5) `node server.js`