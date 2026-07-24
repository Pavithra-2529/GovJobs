# GovJobs India — Government Job Portal

A clean, verified government job listings portal. All links point only to official `.gov.in`, `.nic.in`, and trusted government domains.

---

## ⚡ Quick Start (VS Code)

### Step 1 — Prerequisites
Make sure you have **Node.js** installed.  
Download: https://nodejs.org (choose LTS version)

Verify in terminal:
```bash
node -v   # should print v18 or higher
npm -v    # should print 9 or higher
```

---

### Step 2 — Open Project in VS Code
1. Extract / copy the `govjobs` folder to your computer
2. Open VS Code → **File → Open Folder** → select `govjobs`

---

### Step 3 — Install Dependencies
Open the VS Code terminal (**Terminal → New Terminal**) and run:
```bash
npm install
```

---

### Step 4 — Start the Server
```bash
npm start
```

You will see:
```
  ╔═══════════════════════════════════════╗
  ║     GovJobs India — Job Portal        ║
  ╠═══════════════════════════════════════╣
  ║  Local:   http://localhost:3000        ║
  ╚═══════════════════════════════════════╝
```

---

### Step 5 — Open in Browser
Visit: **http://localhost:3000**

---

## 🌐 Share with Others on Same WiFi

1. Find your computer's local IP address:
   - **Windows**: Run `ipconfig` in CMD → look for `IPv4 Address` (e.g., `192.168.1.5`)
   - **Mac/Linux**: Run `ifconfig` → look for `inet` under `en0` or `eth0`

2. Anyone on the **same WiFi network** can open:
   ```
   http://192.168.1.5:3000
   ```
   *(Replace with your actual IP)*

---

## 📁 Project Structure

```
govjobs/
├── server.js           ← Node.js Express server
├── package.json        ← Project config & dependencies
├── data/
│   └── jobs.json       ← Job listings data
└── public/
    ├── index.html      ← Main webpage
    ├── css/
    │   └── style.css   ← Styles
    └── js/
        └── app.js      ← Search, filter, UI logic
```

---

## ➕ Adding New Jobs

Edit `data/jobs.json` — add a new object:

```json
{
  "id": 16,
  "title": "Job Title Here",
  "organization": "Organization Name",
  "sector": "Banking",
  "qualification": "Degree",
  "eligibility": "B.Sc / B.A / B.Com. Age: 21–28 years.",
  "startDate": "2026-08-01",
  "lastDate": "2026-09-01",
  "vacancies": 500,
  "applyLink": "https://example.gov.in",
  "tags": ["degree", "banking"]
}
```

**Sector options:** `Banking`, `Railways`, `Central Government`, `State Government`, `Defence`  
**Qualification options:** `10th`, `12th`, `Degree`

> ⚠️ Only links from `.gov.in`, `.nic.in`, `ibps.in`, `sbi.co.in` and verified official domains are allowed. Others are filtered out automatically.

---

## 🔒 Security Features

- All `applyLink` URLs are validated against a whitelist of official domains before being served
- No third-party tracking, ads, or unknown redirects
- Apply button opens official site in new tab with `noopener,noreferrer` flag
- Confirmation modal shown before any redirect

---

## 🚀 Deploy Online (Free)

To make the site accessible to everyone on the internet:

### Option A — Railway.app (Recommended, Free)
1. Push code to GitHub
2. Go to https://railway.app → New Project → Deploy from GitHub
3. Select your repo → it auto-deploys
4. Get a public URL like `https://sarkariseva.up.railway.app`

### Option B — Render.com (Free)
1. Push to GitHub
2. https://render.com → New Web Service → Connect repo
3. Build command: `npm install`
4. Start command: `node server.js`

---

Built with ❤️ for Indian job seekers. Zero ads. Zero scams.
