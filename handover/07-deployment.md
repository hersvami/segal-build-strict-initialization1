# 07 — Deployment

> **⚠️ STOP — CRITICAL RULES:**
> 1. **You do NOT have access to the code** — you MUST ask the user for files
> 2. **NEVER create from scratch** — ask "Please provide: [filename]" first
> 3. **BUILD before deploy** — always run `npm run build` first
>
> **AI INSTRUCTION:** Read this module if you need to build or deploy the app.

---

## Other Modules You May Need
- Known issues: `handover/11-known-issues.md`
- Troubleshooting AI: `handover/05-ai-gemini.md`

## Files To Request
- `firebase.json`
- `.firebaserc`
- `package.json`
- `vite.config.ts`

---

## Build & Deploy
```bash
npm install
npm run build
firebase deploy --only hosting
```

**Live URL:** https://segal-build-app.web.app

## Firebase Configuration

### firebase.json
```json
{
  "hosting": {
    "public": "dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "headers": [{
      "source": "**/*.@(html|js|css)",
      "headers": [{"key": "Cache-Control", "value": "no-cache, no-store, must-revalidate"}]
    }]
  }
}
```

### .firebaserc
```json
{
  "projects": { "default": "segal-build-app" }
}
```

## Environment Variables (.env)
```bash
# Optional — AI features (free tier)
VITE_GEMINI_API_KEY=your_gemini_key

# Optional — Photo uploads
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_preset
```

## Troubleshooting
| Issue | Solution |
|---|---|
| Build fails with import error | Check file exists, check export name |
| Cache shows old version | Hard refresh: Ctrl+F5 |
| Firebase deploy fails | Run `firebase login` first |
| AI not working | Check Gemini API key, or use without (keyword fallback) |
