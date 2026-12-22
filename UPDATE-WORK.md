# Updating the live site

Each page has an index.html. The homepage sits at the project root. Service details live under services/. Shared navigation and footer are in src/header.html and src/footer.html. The shared stylesheet is src/studio.css. Only the homepage and Work page load scripts, src/opening.ts and src/reels.ts respectively. Use the Vite server for local previews. Publish the entire dist directory at the site root, keeping subdirectories intact.

## Add founder edits
1. Choose work cleared for public portfolio use. Use a descriptive title if the brand should remain anonymous. Do not publish private footage or music you cannot share.
2. Put an H.264 MP4 in src/reels, for example 20261220-Interior-Walkthrough.mp4. The highest date prefix appears first. The first approved file replaces all three demos automatically. Use one file per project.
3. For instant previews, add a matching poster such as 20261220-Interior-Walkthrough.jpg or .webp. Use lowercase extensions. These titles and credits are for work edited before the agency launched.
4. Preview using npm run dev. For production run npm run build and upload the contents of dist to your static host, or push to your connected build service. Local file changes alone do not change a published site.

Contact opens an email draft to brandbrizemedia@gmail.com. No form data is stored.

## Opening Instagram reel
Export your vertical 9:16 video as an H.264 MP4 with AAC audio, named reel.mp4. Save it in src/intro. Add an optional reel.jpg or reel.webp cover in that same folder. The opening player replaces Orbit automatically when you rebuild and publish. It starts muted when visible. Use the speaker button to toggle audio. Reduced motion and data saver preferences can disable autoplay. Videos and their covers display in their original colors.



## Homepage previews
Home and Work play all visible previews together. Select a reel on Work to open the full original from src/reels. For a lighter homepage, put an optional smaller silent MP4 in src/preview with exactly the same filename as the MP4 in src/reels. If you replace an existing reel, replace its preview too or remove the old preview. New reels without previews use the original video. The six existing preview files are 432 × 768.
