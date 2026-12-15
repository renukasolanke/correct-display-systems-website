# Correct Display Systems — Hostinger PHP + MySQL Backend

Separate PHP 8.2+ PDO MySQL API designed to run on Hostinger (`https://api.yourdomain.com`) while the React + Vite frontend remains hosted on Vercel.

## 1. Create MySQL Database on Hostinger
1. Open **Hostinger hPanel -> Databases -> Management**.
2. Create a new MySQL database and user with full privileges.
3. Open **phpMyAdmin** for that database and import in order:
   - `database/schema.sql` (creates `categories`, `products`, `customers`, `enquiries`, `quotations`, `contact_messages`)
   - `database/seed_products.sql` (seeds all `7` categories and `61` active products)

## 2. Configure Subdomain (`api.yourdomain.com`)
1. In **Hostinger hPanel -> Domains -> Subdomains**, create `api.yourdomain.com` pointing its document root to the `public/` folder (or upload `php-backend/` above `public_html` and set `public/` as document root).
2. Enable **Free SSL Certificate** for `api.yourdomain.com` so all API traffic uses HTTPS.
3. Copy `.env.example` to `.env` inside `php-backend/` and populate:
   - `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS`
   - `ALLOWED_ORIGINS=https://correct-display-systems-website.vercel.app` (add your custom primary website domain too if applicable)
   - `COMPANY_ENQUIRY_EMAIL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_ENCRYPTION`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`
   - `IP_HASH_SALT` (unique random string)

## 3. Connect Vercel Frontend
1. In **Vercel Dashboard -> Project Settings -> Environment Variables**, add:
   - `VITE_ENQUIRY_API_URL=https://api.yourdomain.com/enquiry.php`
2. Redeploy the Vercel project.

## 4. Verify Health & Endpoints
- `GET https://api.yourdomain.com/health.php` should return `200 OK` with `categoriesSeeded: 7` and `activeProductsSeeded: 61`.
- `POST https://api.yourdomain.com/enquiry.php` validates inputs, enforces idempotency keys and duplicate windows, saves to MySQL via PDO prepared statements, sends SMTP confirmation emails, and returns a unique `CDS-YYYYMMDD-XXXXXX` reference ID.
