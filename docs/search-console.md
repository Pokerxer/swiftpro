# Connecting swiftpsl.com to Google Search Console

The site is ready for Search Console: correct canonical URLs, `robots.txt`, a sitemap at
`https://www.swiftpsl.com/sitemap.xml`, structured data (Organization, LocalBusiness, WebSite, services) and
share images. Verifying ownership needs your Google account, so these steps are yours.

## 1. Before you start (Vercel)
In Vercel → the swiftpro project → Settings → Environment Variables (Production):

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://www.swiftpsl.com` (no trailing slash). If it is currently set to `swiftpro.com.ng` or a `vercel.app` address, change it. |

Then redeploy. Check `https://www.swiftpsl.com/robots.txt` ends with `Sitemap: https://www.swiftpsl.com/sitemap.xml`.

## 2. Add the property (pick ONE way)

### Option A, recommended: Domain property (DNS)
Covers `swiftpsl.com`, `www.swiftpsl.com`, http and https in one go. No code change.
1. Go to <https://search.google.com/search-console> and sign in with the company Google account.
2. Add property → **Domain** → type `swiftpsl.com` → Continue.
3. Google shows a TXT record like `google-site-verification=abc123…`. Copy it.
4. Add it as a **TXT record** for `swiftpsl.com` (host `@`) wherever the domain's DNS is managed
   (your registrar, or Vercel → Domains if Vercel manages DNS).
5. Wait a few minutes (up to a day), then click **Verify**.

### Option B: URL-prefix property (HTML tag)
1. Add property → **URL prefix** → `https://www.swiftpsl.com/`.
2. Choose **HTML tag**. Google shows `<meta name="google-site-verification" content="XXXX" />`.
3. In Vercel, add `GOOGLE_SITE_VERIFICATION` = `XXXX` (only the content value) and redeploy.
4. Click **Verify**. The site prints the tag on every page when the variable is set (`app/layout.tsx`).

## 3. After verifying
1. **Sitemaps** → submit `sitemap.xml`. It lists every page, service and blog post and updates hourly.
2. **URL Inspection** → inspect `https://www.swiftpsl.com/` → **Request indexing**. Repeat for `/services` and `/contact`.
3. The previous build told Google the site lived at `swiftpro.com.ng`. Nothing to do there; Google re-reads the
   new canonicals within days to weeks after the redeploy.
4. Optional: link Search Console to Google Analytics (Admin → Product links) once `NEXT_PUBLIC_GA_ID` is set.

## 4. Also worth doing (outside the code)
- **Google Business Profile** for the Abuja office: the biggest boost for "IT company Abuja" searches.
  Use the same name, address and phone as the website.
- Use one address everywhere (the site currently shows House 12b / House 13 / Central Business District).
- If the company has real LinkedIn/Facebook/X pages, add them to `sameAs` in `components/shared/JSONLD.tsx`.
  The old code listed `facebook.com/swiftpro` etc., which were guesses and were removed.
