# Fynveda — Next.js Website

## Local mein chalane ke liye:
```bash
npm install
npm run dev
```
Browser mein kholo: http://localhost:3000

## Vercel pe Deploy karne ke liye:

1. GitHub pe new repo banao — `fynveda-website`
2. Is folder ki saari files upload karo
3. vercel.com pe jao → "New Project" → GitHub repo connect karo
4. Deploy! (automatic ho jayega)

## Cloudflare Pages pe Deploy karne ke liye:

1. GitHub repo banao (upar wala step 1-2)
2. dash.cloudflare.com → Pages → "Connect to Git"
3. Repo select karo
4. Build settings:
   - Framework: Next.js
   - Build command: `npm run build`
   - Output directory: `out`
5. Deploy!
