# Paisa — Deploy to Netlify via GitHub

Follow every step in order. Run each command in your terminal inside the `paisa` folder.

---

## Step 1 — Initialize Git

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "paisa — initial commit"
```

---

## Step 2 — Create GitHub Repo

1. Go to [github.com/new](https://github.com/new)
2. Name it `paisa`
3. Leave it Public or Private — your choice
4. **Do NOT check** "Add README", "Add .gitignore", or "Add license"
5. Click **Create repository**
6. Copy the repo URL — it looks like: `https://github.com/YOUR_USERNAME/paisa.git`

---

## Step 3 — Push Code to GitHub

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/paisa.git
```

```bash
git branch -M main
```

```bash
git push -u origin main
```

Your code is now on GitHub.

---

## Step 4 — Install Netlify Plugin

```bash
npm install -D @netlify/plugin-nextjs
```

---

## Step 5 — Create Netlify Config File

```bash
cat > netlify.toml << 'EOF'
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
EOF
```

---

## Step 6 — Commit the Netlify Config

```bash
git add .
```

```bash
git commit -m "add netlify config"
```

```bash
git push
```

---

## Step 7 — Deploy on Netlify

1. Go to [app.netlify.com](https://app.netlify.com)
2. Click **Add new site**
3. Click **Import from Git**
4. Click **GitHub** and authorize Netlify
5. Search for and select your **paisa** repo
6. Set these build settings exactly:
   - Branch: `main`
   - Build command: `npm run build`
   - Publish directory: `.next`
7. Click **Deploy site**

Wait 2–3 minutes. Netlify will give you a live URL like:
`https://paisa-abc123.netlify.app`

---

## Step 8 — Every Future Update

Whenever you make changes, just run:

```bash
git add .
git commit -m "describe your change here"
git push
```

Netlify auto-deploys every time you push. No manual steps needed.

---

## Troubleshooting

**Build fails on Netlify?**
- Make sure `netlify.toml` exists in the root of your project
- Make sure `@netlify/plugin-nextjs` is in your `package.json` devDependencies
- Check the Netlify build log for the exact error

**Permission denied on git push?**
- Make sure you're logged into GitHub in your terminal
- Run `git remote -v` to confirm the remote URL is correct

**Port already in use locally?**
```bash
npm run dev -- -p 3001
```
Then open `http://localhost:3001`
