# BrandBrizeMedia

Run npm ci with Node 24 and Git LFS installed. Run npm run dev for local editing.
Run npm run build -- --mode pages to build dist for GitHub Pages.
Pushing main starts the Pages workflow. Review staged files before publishing.

## Where to edit

- Each public route has an index.html. The homepage is at the root.
- src/header.html, src/footer.html and src/loader.html are shared across pages.
- src/studio.css and src/site.ts control shared styling and browser behavior.
- src/sculpture.js draws the service animations.
- src/films.ts collects approved previews. src/reels.ts controls playback.
- src/opening.ts controls the introductory video.

## Publishing media

Only add material approved for public viewing. Anyone who can view media can save or record it.
Use a watermarked export if attribution needs to survive copying.

1. Save the public intro as src/intro/reel.mp4 (vertical H.264 with AAC audio).
2. Add a public portfolio export to src/preview with a lowercase .mp4 extension.
   Use one per edit, for example 20261220-Interior-Walkthrough.mp4.
   Descending filename order controls the carousel. Optional .jpg or .webp posters use the same stem.
3. For fast homepage playback add a short silent loop with the same stem in src/loops
   and a .m4v extension. Replace or remove the matching loop when updating a preview.
   Without a loop the homepage uses the approved preview. The Work player uses the preview.
4. Preview both pages. When no edits are available the three public demo studies are used. Keep public/ reserved for those fallbacks. Remove matching loops when retiring previews.

Keep new masters outside the repository. Existing local src/reels files are ignored by Git
and excluded from production. Back them up separately before switching branches or cloning.
Previously published files can remain in Git history and caches. Never expose the dev server publicly.
