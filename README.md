# TEMTOPIA Shop Ledger

Multi-page accounting and shop management site (static HTML + a Supabase database).

Files: `index.html` (Dashboard), `sales.html`, `accounting.html`, `inventory.html`,
`other.html`, `settings.html`, `assets/` (style.css, app.js, config.js), `setup.sql`.

## 1. Create the database (free, about 5 minutes)
1. Sign up at https://supabase.com and create a new project (note the database password).
2. Open **SQL Editor > New query**, paste everything from `setup.sql`, and click **Run**.
   (It must include the `grant` lines. Without them you will see "permission denied for table records".)
3. Open **Authentication > Users > Add user > Create new user**. Enter your email and a
   password, and tick "Auto Confirm User". This is the login you will use on the site.
4. IMPORTANT: open **Authentication > Sign In / Providers > Email** (or Settings) and turn
   OFF "Allow new users to sign up", so nobody else can create an account.
5. Open **Project Settings > API** and copy the **Project URL** and the **anon public** key.

## 2. Connect the site
Open `assets/config.js` and paste the two values:

    supabaseUrl: "https://xxxx.supabase.co",
    supabaseKey: "eyJ..."   // the anon public key

(The anon key is meant to be public. Your data is protected by the login and the
row-level security policy in `setup.sql`. Never put the "service_role" key in this file.)

## 3. Deploy on GitHub Pages
1. Upload ALL files and the `assets` folder to your repository root (keep the folder structure).
2. Settings > Pages > Source: "Deploy from a branch" > `main` and `/ (root)` > Save.
3. Visit `https://<username>.github.io/<repository>/`, sign in, and start recording.

## Notes
- With empty keys in config.js the site runs in offline mode (saved in that browser only).
- Records start empty. Nothing is pre-loaded.
- Settings & Backup can still export/restore a `.json` copy of everything.
- Supabase free projects pause after about a week of no activity; open the dashboard to resume.
