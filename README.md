# Fi Partnership Intake Form

A static partnership intake form for Fi, deployable on Cloudflare Pages, with Google Sheets integration via Apps Script.

---

## Setup

### 1. Google Sheets + Apps Script

1. Create a new Google Sheet (this is where submissions land)
2. Go to **Extensions > Apps Script**
3. Delete any boilerplate code and paste the contents of `google-apps-script.js`
4. Click **Deploy > New deployment**
5. Choose **Web app** as the type
6. Set **Execute as**: your Google account
7. Set **Who has access**: **Anyone**
8. Click **Deploy**, authorize when prompted, and **copy the web app URL**
9. Open `index.html` and replace `YOUR_GOOGLE_APPS_SCRIPT_URL_HERE` with the URL you copied

### 2. Test Locally

Open `index.html` in your browser and submit a test entry. Check the Google Sheet — a new row should appear.

### 3. Deploy to Cloudflare Pages

**Option A — Wrangler CLI:**
```bash
npx wrangler pages project create fi-partnership-form
npx wrangler pages deploy . --project-name fi-partnership-form
```

**Option B — Dashboard:**
1. Go to [Cloudflare Dashboard > Pages](https://dash.cloudflare.com/?to=/:account/pages)
2. Click **Create a project > Direct Upload**
3. Name it `fi-partnership-form`
4. Upload the `index.html` file
5. Click **Deploy**

### 4. Custom Domain (optional)

In Cloudflare Pages project settings, add a custom domain like `partners.tryfi.com`.

---

## Files

| File | Purpose |
|------|---------|
| `index.html` | The form — single file, no build step |
| `google-apps-script.js` | Reference code to paste into Apps Script |
| `README.md` | This file |

## Google Sheet Columns

The script auto-creates headers on first submission:

| Column | Field |
|--------|-------|
| A | Timestamp |
| B | Full Name |
| C | Email |
| D | Phone |
| E | Business Name |
| F | Website |
| G | Partner Type |
| H | Clinic Name (vet) |
| I | Vet Count (vet) |
| J | Vet Interest (vet) |
| K | Store Name (retail) |
| L | Location Count (retail) |
| M | Retail Channel (retail) |
| N | Distributor Name (wholesale) |
| O | Monthly Volume (wholesale) |
| P | Territories (wholesale) |
| Q | Looking For |
| R | Additional Notes |
| S | Submitted At (UTC) |
