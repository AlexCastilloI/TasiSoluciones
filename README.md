
# TASI Bilingual Corporate Site (Next.js 14 + Tailwind)
- Minimalist, visual-first design aligned to TASI branding.
- Bilingual routes: ES `/`, EN `/en`.
- Contact form on Home only, with reCAPTCHA v3 + server validation.
- Nodemailer API route sends leads to informes@tasisoluciones.com.
- SEO ready: OpenGraph/Twitter, sitemap, robots, Organization JSON-LD.
- Optional tracking: GA4 and/or GTM, with conversion event on successful form submit.

## Setup
npm install
cp .env.example .env.local
# Fill env values

## Environment
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
MAIL_DOMAIN=tasisoluciones.com

NEXT_PUBLIC_RECAPTCHA_SITE_KEY=
RECAPTCHA_SECRET_KEY=

# Optional analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
