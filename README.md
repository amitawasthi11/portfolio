# Personal digital home

visit : https://portfolio-tawny-six-91a9p2u13k.vercel.app/

Use Node 24 and npm from this directory. Run `npm install`, then `npm run dev`. Visit http://localhost:3000. For production run `npm run build` then `npm start`.

With no SANITY_PROJECT_ID, the site uses app/data.ts. Alex Morgan is fictional. The sample résumé, generic network destinations, sample writing and Unsplash photography are demonstration material. AlphaMatrix is based on the supplied description and the matrix artwork is an illustration. Connecting a project replaces **all** demo records, including AlphaMatrix. No automatic writes occur.

## Set up Sanity

1. Create a project at [Sanity Manage](https://www.sanity.io/manage), create a **private** dataset named production and invite only authorized editors. Use an account with MFA. Create a dedicated Viewer API token for the web server. Keep it out of source control, browser variables and Studio settings.
2. Create .env.local alongside package.json with the following values, substituting your project ID twice and your token.

```dotenv
SANITY_PROJECT_ID=your_project_id
SANITY_DATASET=production
SANITY_READ_TOKEN=your_viewer_token
SANITY_STUDIO_PROJECT_ID=your_project_id
SANITY_STUDIO_DATASET=production
```

3. Run `npx sanity login`, then `npm run studio` in a separate terminal. Authorize the exact Studio origin (normally http://localhost:3333) in project API → CORS with credentials if prompted. Restart Next after changing environment variables.
4. Publish one Profile. The most recently updated published profile wins. Enter name, role, intro, biography, email, social profile URLs, technical skills in Tags, a portrait or landscape with caption, and a public résumé PDF. Contact uses the visitor's mail app.
5. Create Entry documents. Generate a unique slug, select a section, fill in the summary and add blocks, images with alt text, code snippets and tags. Use priority numbers (higher first), then date for ordering. The first two projects and articles, three milestones and two lifestyle entries appear on Home. For career use Period for a range. A photography entry is an album. Photos also appear on the photography index. Travel accepts a map URL that opens an external interactive map.
6. Add AlphaMatrix in Projects with slug alphamatrix. Suggested summary — “A Python project exploring stock correlations through principal component analysis and Random Matrix Theory.” Add Python and data analysis tags, document inputs and methods, attach your screenshots in Photos and supply GitHub and demo URLs. Only include results you have verified.
7. For a new topic publish a Section with a unique lowercase slug, then reference it in Custom on an Entry. It appears in Explore. Keep slugs stable to preserve incoming links.
8. Use Content preview on a saved Entry draft for a reading preview inside Studio. Publish to make it available on the next fresh page request. Use the document actions menu to unpublish or delete. Verify draft isolation with an incognito window before launch.

## Deployment

Push this directory as a repository, including the generated package-lock.json, excluding .env.local. Import into Vercel with the Next.js preset, Node 24, npm install and npm run build. Set the first three variables above in the appropriate environments. Redeploy after env changes. Check /, /projects/alphamatrix, /photography, /contact and a draft-only URL.

Host Studio separately with `npm run publishStudio` and choose a unique hostname. Confirm the exact HTTPS Studio origin in Sanity CORS and test sign-in and sign-out. The Studio login shell can be public. Access to data and editing is controlled by Sanity membership and permissions. Only upload media intended for public distribution. Asset URLs can be shared even with a private dataset. The public application renders published content only. See [Sanity data security](https://www.sanity.io/docs/content-lake/keeping-your-data-safe).

## Structure

- app/[[...path]]/page.tsx handles indexes, project studies and stories.
- app/data.ts holds the published query and offline sample records. Sample images require internet access.
- app/ui.tsx handles navigation, preferences, motion and native dialog controls.
- app/story.tsx renders rich text for both the public site and the Studio preview.
- sanity.config.tsx defines schemas and preview. Run `npx sanity build` to check Studio separately.
