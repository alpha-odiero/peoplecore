# Search Console and Webmaster Tools Setup

This document explains how to verify the production PeopleCore domain and submit its sitemap. It does not include verification tokens; add real tokens only in the hosting environment.

## Prerequisites

- Production domain deployed at `https://peoplecore-theta.vercel.app`
- Access to Google Search Console
- Access to Bing Webmaster Tools
- Access to Vercel environment variables for `apps/web`
- Production deploy completed after environment variables were set

## 1. Set the production site URL

In Vercel, set the frontend environment variable:

```text
VITE_SITE_URL=https://peoplecore-theta.vercel.app
```

Use the exact production origin. Do not include a trailing slash, path, or `localhost`.

`VITE_SITE_URL` drives:

- Canonical URLs
- Open Graph URLs
- Twitter image URLs
- JSON-LD entity IDs
- `robots.txt` sitemap URL
- Every URL in `sitemap.xml`

## 2. Verify in Google Search Console

### Option A: HTML tag verification

1. In Google Search Console, add the site as a Domain property or URL-prefix property.
2. Choose the HTML tag verification method.
3. Copy the `content` value from the Google meta tag.
4. In Vercel, set:

   ```text
   VITE_GOOGLE_SITE_VERIFICATION=<google-token>
   ```

5. Redeploy the frontend.
6. Confirm the tag is present in the response body for `/`.
7. Select **Verify** in Search Console.

The build injects the token only when `VITE_GOOGLE_SITE_VERIFICATION` is set.

### Option B: DNS verification

1. Choose the DNS verification method in Search Console.
2. Add the provided TXT record at the domain registrar.
3. Select **Verify** after DNS propagates.

DNS verification does not require an application change.

## 3. Verify in Bing Webmaster Tools

### Option A: Import from Google Search Console

1. Open Bing Webmaster Tools.
2. Choose **Import from Google Search Console**.
3. Authorize the same Google account.
4. Import the PeopleCore property.

### Option B: HTML tag verification

1. In Bing Webmaster Tools, add the site.
2. Choose the HTML meta tag method.
3. Copy the `content` value from the Bing meta tag.
4. In Vercel, set:

   ```text
   VITE_BING_SITE_VERIFICATION=<bing-token>
   ```

5. Redeploy the frontend.
6. Confirm the tag is present in the response body for `/`.
7. Select **Verify** in Bing Webmaster Tools.

## 4. Confirm static SEO files

After deployment, open or fetch:

```text
https://peoplecore-theta.vercel.app/robots.txt
https://peoplecore-theta.vercel.app/sitemap.xml
https://peoplecore-theta.vercel.app/og-image.png
```

PowerShell checks:

```powershell
Invoke-WebRequest https://peoplecore-theta.vercel.app/robots.txt | Select-Object -ExpandProperty Content
Invoke-WebRequest https://peoplecore-theta.vercel.app/sitemap.xml | Select-Object -ExpandProperty Content
```

Expected `robots.txt` behavior:

- Private route prefixes are disallowed.
- `/api` is disallowed.
- `Allow: /` is present.
- The sitemap line points to the production sitemap URL.
- There is no broad `Disallow: /*?` rule.

Expected `sitemap.xml` behavior:

- Contains 15 public HTTPS URLs.
- Contains no auth or workspace routes.
- Contains no localhost URLs.
- Uses the production domain consistently.

## 5. Submit the sitemap

### Google Search Console

1. Open the verified property.
2. Go to **Sitemaps**.
3. Enter:

   ```text
   sitemap.xml
   ```

4. Select **Submit**.
5. Confirm status becomes **Success** after processing.

### Bing Webmaster Tools

1. Open the verified site.
2. Go to **Sitemaps**.
3. Submit:

   ```text
   https://peoplecore-theta.vercel.app/sitemap.xml
   ```

4. Confirm the sitemap is processed without errors.

## 6. Request indexing for priority pages

Request indexing manually for these pages after deployment:

```text
https://peoplecore-theta.vercel.app/
https://peoplecore-theta.vercel.app/features
https://peoplecore-theta.vercel.app/features/employee-management
https://peoplecore-theta.vercel.app/features/attendance-management
https://peoplecore-theta.vercel.app/features/leave-management
https://peoplecore-theta.vercel.app/faqs
https://peoplecore-theta.vercel.app/docs
```

Do not request indexing for `/login`, `/register`, private workspace routes, or API routes.

## 7. Post-deployment validation

Use these external tools after the site is live:

- Google Rich Results Test: validate homepage and feature page structured data.
- Google Search Console URL Inspection: confirm canonical selection and indexing.
- Bing URL Inspection: confirm discovery and indexing.
- PageSpeed Insights: collect field and lab Core Web Vitals.
- Lighthouse: check accessibility, SEO, and performance for public pages.

Do not record results from these tools until they have actually been run against the deployed domain.

## 8. Monitoring checklist

Review weekly after launch:

- Sitemap coverage and errors
- Pages excluded by `robots.txt`
- Duplicate canonical warnings
- Missing title/description warnings
- Mobile usability issues
- Core Web Vitals trends
- Queries for mapped keywords
- Unexpected indexed private or auth URLs

If an auth or workspace URL appears in Search Console, confirm that `robots.txt`, `private/index.html`, and the Vercel rewrites were deployed correctly. Remember that `robots.txt` is advisory; authentication and API authorization remain the actual access controls.
